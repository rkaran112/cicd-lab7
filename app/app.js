const http = require('http');
const fs = require('fs');
const path = require('path');

function buildInfo() {
  try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'build-info.json'))); }
  catch { return { version: 'local', builtAt: 'not built' }; }
}

const page = () => {
  const b = buildInfo();
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>CI/CD Pipeline Demo</title>
<style>
:root{--blue:#254a9a;--gold:#c9a65b;--ink:#1d2433}
*{box-sizing:border-box;margin:0;font-family:'Segoe UI',Arial,sans-serif}
body{background:#f4f6fb;color:var(--ink)}
header{background:#fff;border-bottom:4px solid var(--gold);padding:14px 40px}
header img{height:80px}
.hero{background:linear-gradient(135deg,var(--blue),#1a3572);color:#fff;padding:50px 40px}
.hero h1{font-size:36px;margin-bottom:8px}.hero p{font-size:18px;opacity:.9}
.ok{display:inline-block;margin-top:16px;padding:6px 14px;border-radius:20px;border:1px solid var(--gold);background:rgba(255,255,255,.15)}
main{max-width:1000px;margin:-28px auto 40px;padding:0 24px}
.card{background:#fff;border-radius:12px;padding:24px;border-top:4px solid var(--gold);box-shadow:0 4px 14px rgba(20,40,90,.08);margin-bottom:20px}
h2{color:var(--blue);margin-bottom:12px}
.stages{display:flex;gap:10px;flex-wrap:wrap}
.stage{flex:1;min-width:140px;text-align:center;padding:14px;border-radius:10px;background:#eef2fb;border:1px solid #d5ddf0}
.stage b{display:block;color:var(--blue);margin-bottom:4px}
table{width:100%;border-collapse:collapse}td{padding:8px 4px;border-bottom:1px solid #e6e9f2}td:first-child{color:#5b6478;width:35%}
</style></head><body>
<header><img src="/logo.png" alt="Christ University"></header>
<section class="hero"><h1>CI/CD Pipeline Demo</h1><p>Automated build, test and deployment using Jenkins and GitHub Actions.</p>
<span class="ok">&#9679; Deployed successfully</span></section>
<main>
<div class="card"><h2>Pipeline stages</h2><div class="stages">
<div class="stage"><b>1. Checkout</b>Pull code</div><div class="stage"><b>2. Build</b>npm run build</div>
<div class="stage"><b>3. Test</b>npm test</div><div class="stage"><b>4. Docker</b>Build image</div>
<div class="stage"><b>5. Deploy</b>Run container</div></div></div>
<div class="card"><h2>Deployment info</h2><table>
<tr><td>Build number</td><td>${b.version}</td></tr><tr><td>Built at</td><td>${b.builtAt}</td></tr>
<tr><td>Health endpoint</td><td>/health</td></tr><tr><td>Student</td><td>R. Karan, 5MCA-B, 2547241</td></tr></table></div>
</main></body></html>`;
};

function createServer() {
  return http.createServer((req, res) => {
    if (req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ status: 'UP' }));
    }
    if (req.url === '/logo.png') {
      res.writeHead(200, { 'Content-Type': 'image/png' });
      return fs.createReadStream(path.join(__dirname, 'logo.png')).pipe(res);
    }
    if (req.url === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      return res.end(page());
    }
    res.writeHead(404); res.end('Not found');
  });
}
module.exports = { createServer };
