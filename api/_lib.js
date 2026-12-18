// Ajudantes compartilhados pelas duas funções. Arquivos que começam com _ não viram rota na Vercel.
const crypto = require("crypto");

const KEY = process.env.QUIZ_KEY || "retrospectiva-2026";
const N = 20;

function redisConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ""), token };
}

// Executa comandos no Upstash Redis pela API REST (sem dependências).
async function redis(commands) {
  const cfg = redisConfig();
  if (!cfg) throw new Error("Banco não configurado (faltam as variáveis do Upstash Redis).");
  const r = await fetch(cfg.url + "/pipeline", {
    method: "POST",
    headers: { Authorization: "Bearer " + cfg.token, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
  });
  if (!r.ok) throw new Error("Falha ao falar com o banco: " + r.status);
  const out = await r.json();
  return out.map((x) => {
    if (x && x.error) throw new Error(x.error);
    return x.result;
  });
}

// Mesmo critério de desempate do quiz: a resposta da última pergunta decide.
function profileOf(answers) {
  const c = { A: 0, B: 0, C: 0, D: 0 };
  for (const k of answers) c[k]++;
  const last = answers[answers.length - 1];
  const keys = ["A", "B", "C", "D"];
  keys.sort((x, y) => {
    if (c[y] !== c[x]) return c[y] - c[x];
    if (x === last) return -1;
    if (y === last) return 1;
    return keys.indexOf(x) - keys.indexOf(y);
  });
  return keys[0];
}

function isAdmin(req) {
  const given = String(req.headers["x-admin-key"] || "");
  const real = String(process.env.ADMIN_KEY || "");
  if (!real || !given) return false;
  const a = Buffer.from(given), b = Buffer.from(real);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function readAll(raw) {
  const rows = [];
  for (const s of raw || []) {
    try {
      const o = JSON.parse(s);
      if (typeof o.a === "string" && o.a.length === N && /^[ABCD]+$/.test(o.a)) rows.push(o);
    } catch (e) {}
  }
  return rows;
}

module.exports = { KEY, N, redis, profileOf, isAdmin, readAll };
