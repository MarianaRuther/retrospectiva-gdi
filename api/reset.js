// POST /api/reset  (exige x-admin-key)  body: { scope: "quiz" | "live" | "all" }
//  quiz: apaga as respostas do quiz que cada pessoa faz no seu ritmo
//  live: apaga os votos da apresentação ao vivo e volta para a sala de espera
//  all:  os dois
const { KEY, N, redis, isAdmin } = require("./_lib");

const STATE = KEY + ":live:state";
const qKey = (s, i) => KEY + ":live:" + s + ":q" + i;
const pKey = (s) => KEY + ":live:" + s + ":players";

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  if (!isAdmin(req)) return res.status(401).json({ error: "Chave do painel incorreta." });
  try {
    let body = req.body;
    if (typeof body === "string") body = JSON.parse(body);
    const scope = body && body.scope;
    if (!["quiz", "live", "all"].includes(scope)) return res.status(400).json({ error: "Escopo inválido." });

    if (scope === "quiz" || scope === "all") {
      await redis([["DEL", KEY]]);
    }
    if (scope === "live" || scope === "all") {
      const [raw] = await redis([["GET", STATE]]);
      let ver = 0;
      if (raw) {
        try {
          const st = JSON.parse(raw);
          ver = st.ver || 0;
          const dead = [pKey(st.session)];
          for (let i = 0; i < N; i++) dead.push(qKey(st.session, i));
          await redis([["DEL"].concat(dead)]);
        } catch (e) {}
      }
      const fresh = { session: "s" + Date.now().toString(36), q: -1, phase: "lobby", ver: ver + 1 };
      await redis([["SET", STATE, JSON.stringify(fresh)]]);
    }
    return res.status(200).json({ ok: true, scope });
  } catch (e) {
    return res.status(500).json({ error: String(e.message || e) });
  }
};
