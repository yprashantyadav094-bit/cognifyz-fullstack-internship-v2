const express = require('express');

const app = express();
const PORT = 3007;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let items = [
  { id: 1, title: 'Express Server Setup', category: 'Backend', completed: true },
  { id: 2, title: 'REST API CRUD Endpoints', category: 'API', completed: false }
];

app.get('/', (req, res) => {
  res.send(
    '<!DOCTYPE html>' +
    '<html lang="en">' +
    '<head>' +
    '<meta charset="UTF-8" />' +
    '<meta name="viewport" content="width=device-width, initial-scale=1.0" />' +
    '<title>Task 8 - Full Stack CRUD Dashboard</title>' +
    '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet" />' +
    '</head>' +
    '<body class="bg-light">' +
    '<nav class="navbar navbar-dark bg-dark"><div class="container"><span class="navbar-brand fw-bold">Cognifyz Task 8 (Full Stack Dashboard)</span></div></nav>' +
    '<div class="container my-5">' +
    '<div class="row g-3 mb-4 text-center">' +
    '<div class="col-md-4"><div class="card shadow-sm p-3"><div class="text-muted small">Total Items</div><h3 id="statTotal" class="fw-bold mb-0">0</h3></div></div>' +
    '<div class="col-md-4"><div class="card shadow-sm p-3"><div class="text-muted small">Completed</div><h3 id="statDone" class="fw-bold text-success mb-0">0</h3></div></div>' +
    '<div class="col-md-4"><div class="card shadow-sm p-3"><div class="text-muted small">Pending</div><h3 id="statPending" class="fw-bold text-warning mb-0">0</h3></div></div>' +
    '</div>' +
    '<div class="row g-4">' +
    '<div class="col-md-4">' +
    '<div class="card shadow-sm p-4">' +
    '<h5 class="fw-bold mb-3">Create New Item</h5>' +
    '<form id="createForm">' +
    '<div class="mb-3"><label class="form-label">Title</label><input type="text" id="titleInput" class="form-control" required /></div>' +
    '<div class="mb-3"><label class="form-label">Category</label><select id="catInput" class="form-select"><option value="Backend">Backend</option><option value="Frontend">Frontend</option><option value="API">API</option></select></div>' +
    '<button type="submit" class="btn btn-primary w-100">Add Item (POST)</button>' +
    '</form>' +
    '</div>' +
    '</div>' +
    '<div class="col-md-8">' +
    '<div class="card shadow-sm p-4">' +
    '<div class="d-flex justify-content-between align-items-center mb-3">' +
    '<h5 class="fw-bold mb-0">Items Manager</h5>' +
    '<input type="text" id="searchInput" class="form-control w-50" placeholder="Search items..." />' +
    '</div>' +
    '<ul id="itemsList" class="list-group"></ul>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '<script>' +
    'const itemsList = document.getElementById("itemsList");' +
    'const createForm = document.getElementById("createForm");' +
    'const searchInput = document.getElementById("searchInput");' +
    'async function loadItems() {' +
    '  const q = encodeURIComponent(searchInput.value.trim());' +
    '  const res = await fetch("/api/items?q=" + q);' +
    '  const data = await res.json();' +
    '  const allRes = await fetch("/api/items");' +
    '  const allData = await allRes.json();' +
    '  document.getElementById("statTotal").textContent = allData.length;' +
    '  const doneCount = allData.filter(x => x.completed).length;' +
    '  document.getElementById("statDone").textContent = doneCount;' +
    '  document.getElementById("statPending").textContent = allData.length - doneCount;' +
    '  itemsList.innerHTML = data.map(item => "<li class=\\"list-group-item d-flex justify-content-between align-items-center\\"><div><span class=\\"" + (item.completed ? "text-decoration-line-through text-muted" : "fw-semibold") + "\\">" + item.title + "</span> <span class=\\"badge bg-secondary ms-1\\">" + item.category + "</span></div><div><button class=\\"btn btn-sm btn-outline-success me-1\\" onclick=\\"toggleItem(" + item.id + ")\\">" + (item.completed ? "Undo" : "Complete") + "</button><button class=\\"btn btn-sm btn-outline-danger\\" onclick=\\"deleteItem(" + item.id + ")\\">Delete</button></div></li>").join("") || "<li class=\\"list-group-item text-muted\\">Koi item nahi mila.</li>";' +
    '}' +
    'createForm.addEventListener("submit", async function(e) {' +
    '  e.preventDefault();' +
    '  const title = document.getElementById("titleInput").value.trim();' +
    '  const category = document.getElementById("catInput").value;' +
    '  if (!title) return;' +
    '  await fetch("/api/items", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, category }) });' +
    '  document.getElementById("titleInput").value = "";' +
    '  loadItems();' +
    '});' +
    'async function toggleItem(id) {' +
    '  await fetch("/api/items/" + id + "/toggle", { method: "PATCH" });' +
    '  loadItems();' +
    '}' +
    'async function deleteItem(id) {' +
    '  await fetch("/api/items/" + id, { method: "DELETE" });' +
    '  loadItems();' +
    '}' +
    'searchInput.addEventListener("input", loadItems);' +
    'loadItems();' +
    '</script>' +
    '</body>' +
    '</html>'
  );
});

app.get('/api/items', (req, res) => {
  const q = (req.query.q || '').toLowerCase();
  if (!q) return res.json(items);
  res.json(items.filter(x => x.title.toLowerCase().includes(q) || x.category.toLowerCase().includes(q)));
});

app.post('/api/items', (req, res) => {
  const { title, category } = req.body;
  if (!title) return res.status(400).json({ error: 'title is required' });
  const nextId = items.length ? Math.max(...items.map(x => x.id)) + 1 : 1;
  const newItem = { id: nextId, title, category: category || 'Backend', completed: false };
  items.push(newItem);
  res.status(201).json(newItem);
});

app.patch('/api/items/:id/toggle', (req, res) => {
  const id = Number(req.params.id);
  const target = items.find(x => x.id === id);
  if (!target) return res.status(404).json({ error: 'Item not found' });
  target.completed = !target.completed;
  res.json(target);
});

app.delete('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  items = items.filter(x => x.id !== id);
  res.json({ deleted: id });
});

app.listen(PORT, () => {
  console.log('Task 8 running at http://localhost:' + PORT);
});
