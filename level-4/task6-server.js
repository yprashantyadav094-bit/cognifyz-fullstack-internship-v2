const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3005;
const DATA_FILE = path.join(__dirname, 'notes.json');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

function readNotes() {
  if (!fs.existsSync(DATA_FILE)) {
    const initial = [{ id: 1, text: 'Saved in notes.json', tag: 'Persistence' }];
    fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2));
    return initial;
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw || '[]');
}

function writeNotes(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

app.get('/', (req, res) => {
  res.send(
    '<!DOCTYPE html>' +
    '<html lang="en">' +
    '<head>' +
    '<meta charset="UTF-8" />' +
    '<meta name="viewport" content="width=device-width, initial-scale=1.0" />' +
    '<title>Task 6 - Persistent Notes API</title>' +
    '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet" />' +
    '</head>' +
    '<body class="bg-light">' +
    '<nav class="navbar navbar-dark bg-dark"><div class="container"><span class="navbar-brand fw-bold">Cognifyz Task 6 (JSON Storage)</span></div></nav>' +
    '<div class="container my-5">' +
    '<div class="row g-4">' +
    '<div class="col-md-5">' +
    '<div class="card shadow-sm p-4">' +
    '<h4 class="fw-bold mb-3">Add Persistent Note</h4>' +
    '<form id="noteForm">' +
    '<div class="mb-3"><label class="form-label">Note Text</label><input type="text" id="noteText" class="form-control" required /></div>' +
    '<div class="mb-3"><label class="form-label">Tag</label><input type="text" id="noteTag" class="form-control" value="Task 6" required /></div>' +
    '<button type="submit" class="btn btn-primary">Save to notes.json</button>' +
    '</form>' +
    '</div>' +
    '</div>' +
    '<div class="col-md-7">' +
    '<div class="card shadow-sm p-4">' +
    '<h4 class="fw-bold mb-3">Saved Notes</h4>' +
    '<ul id="notesList" class="list-group mb-3"></ul>' +
    '<a href="/api/notes" target="_blank" class="btn btn-sm btn-outline-secondary">View JSON (/api/notes)</a>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '<script>' +
    'const notesList = document.getElementById("notesList");' +
    'const noteForm = document.getElementById("noteForm");' +
    'async function loadNotes() {' +
    '  const res = await fetch("/api/notes");' +
    '  const data = await res.json();' +
    '  notesList.innerHTML = data.map(n => "<li class=\\"list-group-item d-flex justify-content-between align-items-center\\"><span><strong>" + n.text + "</strong> <span class=\\"badge bg-secondary ms-1\\">" + n.tag + "</span></span><button class=\\"btn btn-sm btn-outline-danger\\" onclick=\\"deleteNote(" + n.id + ")\\">Delete</button></li>").join("");' +
    '}' +
    'async function deleteNote(id) {' +
    '  await fetch("/api/notes/" + id, { method: "DELETE" });' +
    '  loadNotes();' +
    '}' +
    'noteForm.addEventListener("submit", async function(e) {' +
    '  e.preventDefault();' +
    '  const text = document.getElementById("noteText").value.trim();' +
    '  const tag = document.getElementById("noteTag").value.trim();' +
    '  if (!text || !tag) return;' +
    '  await fetch("/api/notes", {' +
    '    method: "POST",' +
    '    headers: { "Content-Type": "application/json" },' +
    '    body: JSON.stringify({ text, tag })' +
    '  });' +
    '  document.getElementById("noteText").value = "";' +
    '  loadNotes();' +
    '});' +
    'loadNotes();' +
    '</script>' +
    '</body>' +
    '</html>'
  );
});

app.get('/api/notes', (req, res) => {
  res.json(readNotes());
});

app.post('/api/notes', (req, res) => {
  const { text, tag } = req.body;
  if (!text || !tag) {
    return res.status(400).json({ error: 'text and tag are required' });
  }
  const notes = readNotes();
  const nextId = notes.length ? Math.max(...notes.map(n => n.id)) + 1 : 1;
  const newNote = { id: nextId, text, tag };
  notes.push(newNote);
  writeNotes(notes);
  res.status(201).json(newNote);
});

app.delete('/api/notes/:id', (req, res) => {
  const id = Number(req.params.id);
  const notes = readNotes();
  const filtered = notes.filter(n => n.id !== id);
  writeNotes(filtered);
  res.json({ deleted: id });
});

app.listen(PORT, () => {
  console.log('Task 6 running at http://localhost:' + PORT);
});
