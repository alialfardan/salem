import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { ChildProcess, spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const USER = 'test-admin';
const PASS = 'a-long-test-password';
const PNG =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

interface Server {
  url: string;
  cwd: string;
  proc: ChildProcess;
}
const servers: Server[] = [];

// Runs the real server against a throwaway copy of data/.
async function start(port: number, env: Record<string, string>): Promise<Server> {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'scco-'));
  fs.cpSync(path.join(ROOT, 'data'), path.join(cwd, 'data'), { recursive: true });
  const proc = spawn(process.execPath, ['--import', import.meta.resolve('tsx'), path.join(ROOT, 'server.ts')], {
    cwd,
    env: {
      PATH: process.env.PATH,
      NODE_ENV: 'production',
      SERVER_PORT: String(port),
      ...env,
    },
    stdio: 'ignore',
  });
  const server = { url: `http://127.0.0.1:${port}`, cwd, proc };
  servers.push(server);
  for (let i = 0; i < 100; i++) {
    try {
      await fetch(`${server.url}/api/health`);
      return server;
    } catch {
      await new Promise((r) => setTimeout(r, 100));
    }
  }
  throw new Error('server did not start');
}

const send = (s: Server, method: string, route: string, body?: unknown, cookie = '') =>
  fetch(s.url + route, {
    method,
    headers: { 'Content-Type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

const login = (s: Server, username = USER, password = PASS) =>
  send(s, 'POST', '/api/admin/login', { username, password });

const cookieOf = (res: Response) => (res.headers.get('set-cookie') || '').split(';')[0];
const readData = (s: Server, file: string) =>
  JSON.parse(fs.readFileSync(path.join(s.cwd, 'data', file), 'utf-8'));

let main: Server;
let unset: Server;
let weak: Server;
let limited: Server;

before(async () => {
  const creds = { ADMIN_USERNAME: USER, ADMIN_PASSWORD: PASS };
  [main, unset, weak, limited] = await Promise.all([
    start(34101, creds),
    start(34102, {}),
    start(34103, { ADMIN_USERNAME: USER, ADMIN_PASSWORD: 'short' }),
    start(34104, creds),
  ]);
});

after(() => {
  for (const s of servers) {
    s.proc.kill();
    fs.rmSync(s.cwd, { recursive: true, force: true });
  }
});

const WRITES: [string, string, unknown?][] = [
  ['POST', '/api/photos', { imageUrl: PNG }],
  ['PUT', '/api/photos/photo-1', { title: 'x' }],
  ['DELETE', '/api/photos/photo-1'],
  ['POST', '/api/photos/clear-uploaded'],
  ['DELETE', '/api/photos/uploaded/all'],
  ['POST', '/api/photos/sync', { photos: [] }],
  ['POST', '/api/program-images', { programKey: 'maternal', imageUrl: 'https://example.com/x.png' }],
  ['POST', '/api/site-content', { accountNumber: 'x' }],
  ['POST', '/api/certificates', { imageUrl: PNG }],
  ['DELETE', '/api/certificates/cert-acso-7455'],
  ['POST', '/api/logo', { logoDataUrl: PNG }],
  ['POST', '/API/site-content', { accountNumber: 'x' }],
];

for (const [method, route, body] of WRITES) {
  test(`${method} ${route} is refused without a session`, async () => {
    assert.equal((await send(main, method, route, body)).status, 401);
  });
}

test('a GET request cannot clear uploaded photos', async () => {
  const cookie = cookieOf(await login(main));
  await send(main, 'POST', '/api/photos', { id: 'keep-me', imageUrl: PNG }, cookie);
  await send(main, 'GET', '/api/photos/clear-uploaded', undefined, cookie);
  assert.ok(readData(main, 'gallery-photos.json').some((p: { id: string }) => p.id === 'keep-me'));
});

test('public reads stay open', async () => {
  for (const r of ['photos', 'program-images', 'site-content', 'certificates', 'logo']) {
    assert.equal((await fetch(`${main.url}/api/${r}`)).status, 200, r);
  }
});

test('wrong credentials are refused and set no cookie', async () => {
  const res = await login(main, USER, 'wrong-password');
  assert.equal(res.status, 401);
  assert.equal(res.headers.get('set-cookie'), null);
});

test('login sets a hardened cookie that authorizes writes', async () => {
  const res = await login(main);
  assert.equal(res.status, 200);
  const header = res.headers.get('set-cookie') || '';
  assert.match(header, /HttpOnly/i);
  assert.match(header, /SameSite=Strict/i);
  assert.match(header, /Secure/i);
  const saved = await send(main, 'POST', '/api/site-content', { motto: 'New' }, cookieOf(res));
  assert.equal(saved.status, 200);
  assert.equal(readData(main, 'site-content.json').motto, 'New');
});

test('session endpoint reports whether the caller is signed in', async () => {
  const cookie = cookieOf(await login(main));
  const anon = await (await send(main, 'GET', '/api/admin/session')).json();
  const authed = await (await send(main, 'GET', '/api/admin/session', undefined, cookie)).json();
  assert.equal(anon.authenticated, false);
  assert.equal(authed.authenticated, true);
  assert.equal(authed.username, USER);
});

test('a session with an altered expiry is refused', async () => {
  const [name, value] = cookieOf(await login(main)).split('=');
  const [expiry, signature] = value.split('.');
  const forged = `${name}=${Number(expiry) + 1000}.${signature}`;
  assert.equal((await send(main, 'POST', '/api/site-content', { motto: 'x' }, forged)).status, 401);
});

test('logout clears the cookie', async () => {
  const res = await send(main, 'POST', '/api/admin/logout', undefined, cookieOf(await login(main)));
  assert.equal(res.status, 200);
  assert.match(res.headers.get('set-cookie') || '', /Expires=Thu, 01 Jan 1970/);
});

test('login is disabled when credentials are missing or too short', async () => {
  assert.equal((await login(unset, '', '')).status, 503);
  assert.equal((await login(weak, USER, 'short')).status, 503);
  assert.equal((await send(unset, 'POST', '/api/site-content', { motto: 'x' })).status, 401);
});

test('repeated failed logins are throttled', async () => {
  for (let i = 0; i < 5; i++) assert.equal((await login(limited, USER, 'nope')).status, 401);
  assert.equal((await login(limited)).status, 429);
});

test('uploads cannot escape the uploads folder or store SVG', async () => {
  const cookie = cookieOf(await login(main));
  const key = await send(main, 'POST', '/api/program-images', { programKey: '/../../evil', imageUrl: PNG }, cookie);
  assert.equal(key.status, 400);
  const svg = 'data:image/svg+xml;base64,PHN2Zy8+';
  assert.equal((await send(main, 'POST', '/api/photos', { imageUrl: svg }, cookie)).status, 400);
});

test('no credentials remain in the source', () => {
  for (const f of ['server.ts', 'src/App.tsx', 'src/components/AdminLogin.tsx', 'src/components/AdminDashboard.tsx']) {
    const text = fs.readFileSync(path.join(ROOT, f), 'utf-8');
    assert.doesNotMatch(text, /password\w* === ['"]/i, f);
    assert.doesNotMatch(text, /alialfardan/i, f);
  }
});
