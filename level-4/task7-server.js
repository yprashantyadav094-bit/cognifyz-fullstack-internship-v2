const express = require('express');

const app = express();
const PORT = 3006;

const VALID_API_KEY = 'cognifyz-secret-123';
const requestLogs = [];
const ipHitMap = new Map();

// Request Logger Middleware
app.use((req, res, next) => {
  requestLogs.unshift({
    time: new Date().toLocaleTimeString(),
    method: req.method,
    path: req.originalUrl
  });
  if (requestLogs.length > 15) requestLogs.pop();
  next();
});

// Rate Limiter Middleware (max 25 requests per minute per IP)
app.use((req, res, next) => {
  const ip = req.ip || 'local';
  const now = Date.now();
  const windowMs = 60 * 1000;
  const hits = (ipHitMap.get(ip) || []).filter(ts => now - ts < windowMs);
  if (hits.length >= 25) {
    return res.status(429).json({ error: 'Rate limit exceeded. Try again in a minute.' });
  }
  hits.push(now);
  ipHitMap.set(ip, hits);
  next();
});

// API Key Auth Middleware for /api/secure-data
function requireApiKey(req, res, next) {
  const key = req.header('x-api-key') || req.query.apiKey;
  if (key !== VALID_API_KEY) {
    return res.status(401).json({ error: 'Unauthorized: Invalid or missing API key' });
  }
  next();
}

app.get('/', (req, res) => {
  res.send(
    '<!DOCTYPE html>' +
    '<html lang="en">' +
    '<head>' +
    '<meta charset="UTF-8" />' +
    '<meta name="viewport" content="width=device-width, initial-scale=1.0" />' +
    '<title>Task 7 - API Key Middleware & Logs</title>' +
    '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet" />' +
    '</head>' +
    '<body class="bg-light">' +
    '<nav class="navbar navbar-dark bg-dark"><div class="container"><span class="navbar-brand fw-bold">Cognifyz Task 7 (Middleware & Auth)</span></div></nav>' +
    '<div class="container my-5">' +
    '<div class="row g-4">' +
    '<div class="col-md-6">' +
    '<div class="card shadow-sm p-4">' +
    '<h4 class="fw-bold mb-3">Test Protected API</h4>' +
    '<p class="text-muted small">Valid Key: <code>cognifyz-secret-123</code></p>' +
    '<div class="mb-3">' +
    '<label class="form-label">API Key</label>' +
    '<input type="text" id="apiKeyInput" class="form-control" value="cognifyz-secret-123" />' +
    '</div>' +
    '<button id="callValidBtn" class="btn btn-success me-2">Call with Key</button>' +
    '<button id="callInvalidBtn" class="btn btn-outline-danger">Call with Wrong Key</button>' +
    '<pre id="apiResult" class="bg-dark text-white p-3 rounded mt-3 small">Response yahan dikhega...</pre>' +
    '</div>' +
    '</div>' +
    '<div class="col-md-6">' +
    '<div class="card shadow-sm p-4">' +
    '<h4 class="fw-bold mb-3">Recent Request Logs</h4>' +
    '<ul id="logList" class="list-group small"></ul>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '<script>' +
    'const apiKeyInput = document.getElementById("apiKeyInput");' +
    'const apiResult = document.getElementById("apiResult");' +
    'const logList = document.getElementById("logList");' +
    'async function refreshLogs() {' +
    '  const res = await fetch("/api/logs");' +
    '  const logs = await res.json();' +
    '  logList.innerHTML = logs.map(l => "<li class=\\"list-group-item d-flex justify-content-between\\"><span><strong>" + l.method + "</strong> " + l.path + "</span><span class=\\"text-muted\\">" + l.time + "</span></li>").join("");' +
    '}' +
    'async function testEndpoint(keyVal) {' +
    '  const res = await fetch("/api/secure-data", { headers: { "x-api-key": keyVal } });' +
    '  const data = await res.json();' +
    '  apiResult.textContent = "Status " + res.status + ":\\n" + JSON.stringify(data, null, 2);' +
    '  refreshLogs();' +
    '}' +
    'document.getElementById("callValidBtn").onclick = () => testEndpoint(apiKeyInput.value.trim());' +
    'document.getElementById("callInvalidBtn").onclick = () => testEndpoint("wrong-key");' +
    'refreshLogs();' +
    '</script>' +
    '</body>' +
    '</html>'
  );
});

app.get('/api/secure-data', requireApiKey, (req, res) => {
  res.json({
    status: 'authorized',
    task: 'Task 7 - Middleware, Rate Limit & Logging',
    message: 'Access granted with valid API key.'
  });
});

app.get('/api/logs', (req, res) => {
  res.json(requestLogs);
});

app.listen(PORT, () => {
  console.log('Task 7 running at http://localhost:' + PORT);
});
