// GET /api/stats
//  - sem chave: devolve só o total e a contagem por perfil (o quiz usa para mostrar "o time até agora")
//  - com o header x-admin-key correto: devolve tudo para o painel (por pergunta, por perfil e as últimas respostas)
const { KEY, N, redis, isAdmin, readAll } = require("./_lib");

const LETTERS = ["A", "B", "C", "D"];
const empty = () => ({ A: 0, B: 0, C: 0, D: 0 });

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") return res.status(405).json({ error: "Use GET." });
  try {
    const [raw] = await redis([["LRANGE", KEY, 0, -1]]);
    const rows = readAll(raw);
    const profiles = empty();
    for (const r of rows) profiles[r.p]++;
    const out = { total: rows.length, profiles };

    if (req.query && req.query.full) {
      if (!isAdmin(req)) return res.status(401).json({ error: "Chave do painel incorreta." });
      const perQuestion = Array.from({ length: N }, empty);
      const byProfile = {};
      for (const k of LETTERS) byProfile[k] = { n: 0, perQuestion: Array.from({ length: N }, empty) };
      for (const r of rows) {
        byProfile[r.p].n++;
        for (let i = 0; i < N; i++) {
          perQuestion[i][r.a[i]]++;
          byProfile[r.p].perQuestion[i][r.a[i]]++;
        }
      }
      out.perQuestion = perQuestion;
      out.byProfile = byProfile;
      out.recent = rows.slice(-12).reverse().map((r) => ({ t: r.t, p: r.p }));
    }
    return res.status(200).json(out);
  } catch (e) {
    return res.status(500).json({ error: String(e.message || e) });
  }
};
