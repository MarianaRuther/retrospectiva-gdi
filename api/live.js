// Modo ao vivo (pergunta por pergunta), controlado pelo host.
//
// GET  /api/live                    estado público (cacheado 1s no CDN, barato para muitos celulares)
// GET  /api/live?host=1             estado + nº de pessoas e de respostas (exige x-admin-key)
// POST /api/live {action:"join",pid}
// POST /api/live {action:"vote",pid,q,letter}
// POST /api/live {action:"start"|"reveal"|"next"|"reset"}   (exige x-admin-key)
const { KEY, N, redis, profileOf, isAdmin } = require("./_lib");

const STATE = KEY + ":live:state";
const qKey = (s, i) => KEY + ":live:" + s + ":q" + i;
const pKey = (s) => KEY + ":live:" + s + ":players";
const TTL = 60 * 60 * 24 * 7;
const LETTERS = ["A", "B", "C", "D"];

function fresh(ver) {
  return { session: "s" + Date.now().toString(36), q: -1, phase: "lobby", ver: (ver || 0) + 1 };
}

async function getState() {
  const [raw] = await redis([["GET", STATE]]);
  if (raw) {
    try { return JSON.parse(raw); } catch (e) {}
  }
  const st = fresh(0);
  await redis([["SET", STATE, JSON.stringify(st)]]);
  return st;
}

function pairs(x) {
  // HGETALL volta como lista plana [campo, valor, ...] (ou como objeto, conforme o cliente)
  if (Array.isArray(x)) {
    const out = [];
    for (let i = 0; i + 1 < x.length; i += 2) out.push([x[i], x[i + 1]]);
    return out;
  }
  return Object.entries(x || {});
}

module.exports = async (req, res) => {
  try {
    if (req.method === "GET") {
      const st = await getState();
      if (req.query && req.query.host) {
        res.setHeader("Cache-Control", "no-store");
        if (!isAdmin(req)) return res.status(401).json({ error: "Chave do painel incorreta." });
        const cmds = [["SCARD", pKey(st.session)]];
        if (st.phase === "answering") cmds.push(["HLEN", qKey(st.session, st.q)]);
        const out = await redis(cmds);
        return res.status(200).json(Object.assign({}, st, { players: out[0], answered: st.phase === "answering" ? out[1] : undefined }));
      }
      res.setHeader("Cache-Control", "public, s-maxage=1, stale-while-revalidate=2");
      return res.status(200).json(st);
    }

    res.setHeader("Cache-Control", "no-store");
    if (req.method !== "POST") return res.status(405).json({ error: "Use GET ou POST." });
    let body = req.body;
    if (typeof body === "string") body = JSON.parse(body);
    body = body || {};
    const action = body.action;

    if (action === "join" || action === "vote") {
      const pid = String(body.pid || "");
      if (!/^[a-z0-9]{8,40}$/i.test(pid)) return res.status(400).json({ error: "Identificador inválido." });
      const st = await getState();
      if (action === "join") {
        await redis([["SADD", pKey(st.session), pid], ["EXPIRE", pKey(st.session), TTL]]);
        return res.status(200).json({ ok: true, session: st.session });
      }
      const q = Number(body.q), letter = body.letter;
      if (!Number.isInteger(q) || q < 0 || q >= N || !LETTERS.includes(letter)) {
        return res.status(400).json({ error: "Voto inválido." });
      }
      if (st.phase !== "answering" || st.q !== q) {
        return res.status(409).json({ error: "Essa pergunta já foi encerrada.", state: st });
      }
      await redis([
        ["SADD", pKey(st.session), pid],
        ["HSET", qKey(st.session, q), pid, letter],
        ["EXPIRE", qKey(st.session, q), TTL],
      ]);
      return res.status(200).json({ ok: true });
    }

    if (!["start", "reveal", "next", "reset"].includes(action)) {
      return res.status(400).json({ error: "Ação desconhecida." });
    }
    if (!isAdmin(req)) return res.status(401).json({ error: "Chave do painel incorreta." });
    const st = await getState();
    let next = null;

    if (action === "reset") {
      // apaga de verdade os votos e as pessoas da sessão que está terminando
      const dead = [pKey(st.session)];
      for (let i = 0; i < N; i++) dead.push(qKey(st.session, i));
      await redis([["DEL"].concat(dead)]);
      next = fresh(st.ver);
    } else if (action === "start") {
      if (st.phase !== "lobby") return res.status(200).json(st);
      next = { session: st.session, q: 0, phase: "answering", ver: st.ver + 1 };
    } else if (action === "reveal") {
      if (st.phase !== "answering") return res.status(200).json(st);
      const [vals] = await redis([["HVALS", qKey(st.session, st.q)]]);
      const counts = { A: 0, B: 0, C: 0, D: 0 };
      for (const v of vals || []) if (counts[v] !== undefined) counts[v]++;
      const total = counts.A + counts.B + counts.C + counts.D;
      next = { session: st.session, q: st.q, phase: "results", counts, total, ver: st.ver + 1 };
    } else if (action === "next") {
      if (st.phase !== "results") return res.status(200).json(st);
      if (st.q < N - 1) {
        next = { session: st.session, q: st.q + 1, phase: "answering", ver: st.ver + 1 };
      } else {
        const all = await redis(Array.from({ length: N }, (_, i) => ["HGETALL", qKey(st.session, i)]));
        const per = {};
        all.forEach((h) => pairs(h).forEach(([pid]) => { per[pid] = per[pid] || []; }));
        all.forEach((h, i) => pairs(h).forEach(([pid, l]) => { if (LETTERS.includes(l)) per[pid][i] = l; }));
        const profiles = { A: 0, B: 0, C: 0, D: 0 };
        let people = 0;
        Object.keys(per).forEach((pid) => {
          const letters = per[pid].filter(Boolean);
          if (!letters.length) return;
          profiles[profileOf(letters)]++;
          people++;
        });
        next = { session: st.session, q: N, phase: "end", end: { profiles, players: people }, ver: st.ver + 1 };
      }
    }

    await redis([["SET", STATE, JSON.stringify(next)]]);
    return res.status(200).json(next);
  } catch (e) {
    return res.status(500).json({ error: String(e.message || e) });
  }
};
