// Sonda CDP local SHL: Chromium headless shell, file://, 390x844, window.open stub, red http(s) abortada.
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

const CHROME = process.env.HOME + '/.cache/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-linux64/chrome-headless-shell';
const PORT = 9333;

export async function launch(url) {
  const proc = spawn(CHROME, ['--headless', '--disable-gpu', '--no-sandbox', `--remote-debugging-port=${PORT}`,
    '--window-size=390,844', 'about:blank'], { stdio: 'ignore' });
  let wsUrl;
  for (let i = 0; i < 50; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' });
      const j = await r.json(); wsUrl = j.webSocketDebuggerUrl; break;
    } catch { await sleep(200); }
  }
  if (!wsUrl) throw new Error('no CDP');
  const ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pending = new Map(); const events = [];
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); }
    else if (d.method) events.push(d);
  };
  const send = (method, params = {}) => new Promise((res) => {
    const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params }));
  });
  await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  // abort http(s) except CDP itself: use Fetch domain
  await send('Fetch.enable', { patterns: [{ urlPattern: 'http://*', requestStage: 'Request' }, { urlPattern: 'https://*', requestStage: 'Request' }] });
  const origOnMessage = ws.onmessage;
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.method === 'Fetch.requestPaused') {
      send('Fetch.failRequest', { requestId: d.params.requestId, errorReason: 'BlockedByClient' });
      return;
    }
    origOnMessage(m);
  };
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `
    window.__opened=[]; window.open=function(u){window.__opened.push(String(u)); return null;};
    window.__errors=[]; window.addEventListener('error',e=>window.__errors.push(String(e.message)));
  `});
  await send('Page.navigate', { url });
  await sleep(2500);
  const ev = async (expr) => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 500));
    return r.result?.result?.value;
  };
  return { proc, ws, send, ev, events, sleep,
    close: () => { try { ws.close(); } catch {} proc.kill('SIGKILL'); } };
}
