// POST /api/submit  body: { answers: ["A","C", ... 20 letras] }
// Guarda só as letras e o perfil calculado, sem nome e sem IP.
const { KEY, N, redis, profileOf, readAll } = require("./_lib");

function summarize(rows) {
  const profiles = { A: 0, B: 0, C: 0, D: 0 };
  for (const r of rows) profiles[r.p]++;
  return { total: rows.length, profiles };
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  try {
    let body = req.body;
    if (typeof body === "string") body = JSON.parse(body);
    const answers = body && body.answers;
    if (!Array.isArray(answers) || answers.length !== N || !answers.every((k) => ["A", "B", "C", "D"].includes(k))) {
      return res.status(400).json({ error: "Respostas inválidas." });
    }
    const item = { t: Date.now(), a: answers.join(""), p: profileOf(answers) };
    await redis([["RPUSH", KEY, JSON.stringify(item)]]);
    const [raw] = await redis([["LRANGE", KEY, 0, -1]]);
    return res.status(200).json({ ok: true, profile: item.p, ...summarize(readAll(raw)) });
  } catch (e) {
    return res.status(500).json({ error: String(e.message || e) });
  }
};
