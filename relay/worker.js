/* らくたび（暫定名。旧称：旅のしおり）中継サーバー（Cloudflare Workers）
   役割：AIの鍵と地図の鍵を預かり、アプリからの求めを取り次ぐ。鍵はアプリにもプログラムにも置かない。
   設定する値（Cloudflare の「変数とシークレット」に、種類「シークレット」で入れる）：
     GEMINI_KEY … AIの鍵（tabi-ai の Gemini API キー）
     MAPS_KEY   … 地図の鍵（Maps Platform API Key）
   任意：ALLOWED_ORIGIN … 使えるアプリの場所。入れなければ下の値を使う
   鍵の扱い：
   ・AIの鍵は、このサーバーから Google へ送る時にだけ使う。アプリ（ブラウザ）へは決して返さない。
   ・地図の鍵は、ブラウザで地図を表示するために必要なので /config で返す。Google 側で、使える場所をアプリの場所だけに制限しておくこと。
   ・鍵を記録（ログ）に書かない。応答は保存させない（no-store）。 */
const DEFAULT_ORIGIN = 'https://akira11012000.github.io';
const BASE = 'https://generativelanguage.googleapis.com/v1beta/';
const hits = new Map();          // 使いすぎを防ぐための、かんたんな回数の記録
let MODEL = null, MODEL_AT = 0;  // 使うAIのモデル（1時間ごとに選び直す）

function cors(origin) {
  return { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer',
           'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
           'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', 'Vary': 'Origin' };
}
function json(obj, status, origin) {
  return new Response(JSON.stringify(obj), { status: status || 200, headers: { 'Content-Type': 'application/json; charset=utf-8', ...cors(origin) } });
}
function limited(ip) {   // 同じ接続元からは、10分に60回まで
  const now = Date.now(), rec = (hits.get(ip) || []).filter(t => now - t < 600000);
  rec.push(now); hits.set(ip, rec);
  if (hits.size > 5000) hits.clear();
  return rec.length > 60;
}
async function pickModel(env) {
  if (env.GEMINI_MODEL) return env.GEMINI_MODEL;
  if (MODEL && Date.now() - MODEL_AT < 3600000) return MODEL;
  const r = await fetch(BASE + 'models?pageSize=200', { headers: { 'x-goog-api-key': env.GEMINI_KEY } });
  const j = await r.json();
  if (!r.ok) throw Object.assign(new Error('models'), { status: r.status, body: j });
  const ver = n => { const m = /gemini-(\d+(?:\.\d+)?)/.exec(n); return m ? parseFloat(m[1]) : 0; };
  const ok = (j.models || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
    .map(m => String(m.name).replace(/^models\//, ''))
    .filter(n => /^gemini-/.test(n) && !/preview|exp|tts|image|live|audio|embedding|robotics|computer/.test(n));
  const rank = n => (/flash-lite/.test(n) ? 2 : /flash/.test(n) ? 1 : 0) * 100 + ver(n);
  ok.sort((a, b) => rank(b) - rank(a));
  if (!ok.length) throw Object.assign(new Error('nomodel'), { status: 404, body: { error: { message: 'no usable model' } } });
  MODEL = ok[0]; MODEL_AT = Date.now();
  return MODEL;
}

export default {
  async fetch(request, env) {
    const allow = env.ALLOWED_ORIGIN || DEFAULT_ORIGIN;
    const origin = request.headers.get('Origin') || '';
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(allow) });
    if (url.pathname === '/' && request.method === 'GET')
      return new Response('tabi relay OK\nGEMINI_KEY: ' + (env.GEMINI_KEY ? 'set' : 'MISSING') + '\nMAPS_KEY: ' + (env.MAPS_KEY ? 'set' : 'MISSING') + '\n',
        { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
    if (origin !== allow) return json({ error: { message: 'このアプリ以外からは使えません。' } }, 403, allow);
    const ip = request.headers.get('CF-Connecting-IP') || 'x';
    if (limited(ip)) return json({ error: { message: '短い時間に回数が多すぎます。' } }, 429, allow);

    if (url.pathname === '/config' && request.method === 'GET')
      return json({ maps: env.MAPS_KEY || '', ai: !!env.GEMINI_KEY }, 200, allow);

    if (url.pathname === '/ai' && request.method === 'POST') {
      if (!env.GEMINI_KEY) return json({ error: { message: 'サーバーにAIの鍵が設定されていません。' } }, 500, allow);
      const len = +(request.headers.get('Content-Length') || 0);
      if (len > 3000000) return json({ error: { message: '送る内容が大きすぎます。' } }, 413, allow);
      let body; try { body = await request.json(); } catch (e) { return json({ error: { message: 'bad request' } }, 400, allow); }
      if (!body || !Array.isArray(body.parts) || !body.parts.length || body.parts.length > 4) return json({ error: { message: 'bad request' } }, 400, allow);
      const maxTok = Math.max(200, Math.min(8000, +body.maxTok || 1200));
      const call = async model => fetch(BASE + 'models/' + model + ':generateContent', {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_KEY },
        body: JSON.stringify({ contents: [{ role: 'user', parts: body.parts }], generationConfig: { responseMimeType: 'application/json', temperature: 0.4, maxOutputTokens: maxTok } }) });
      try {
        let model = await pickModel(env), r = await call(model);
        if (r.status === 404 && !env.GEMINI_MODEL) { MODEL = null; model = await pickModel(env); r = await call(model); }
        const j = await r.json().catch(() => ({}));
        j._model = model;
        const out = JSON.stringify(j);
        if (out.includes(env.GEMINI_KEY)) return json({ error: { message: 'relay error' } }, 502, allow);
        return json(j, r.status, allow);
      } catch (e) {
        return json(e.body || { error: { message: 'relay error' } }, e.status || 502, allow);
      }
    }
    return json({ error: { message: 'not found' } }, 404, allow);
  }
};
