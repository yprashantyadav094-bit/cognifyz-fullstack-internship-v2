const express = require('express');
const path = require('path');

const app = express();
const PORT = 3003;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.send(
    '<!DOCTYPE html>' +
    '<html lang="en">' +
    '<head>' +
    '<meta charset="UTF-8" />' +
    '<meta name="viewport" content="width=device-width, initial-scale=1.0" />' +
    '<title>Task 4 - Interactive DOM & Validation</title>' +
    '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet" />' +
    '<link rel="stylesheet" href="/styles.css" />' +
    '</head>' +
    '<body class="bg-light">' +
    '<nav class="navbar navbar-dark bg-dark"><div class="container"><span class="navbar-brand fw-bold">Cognifyz Task 4</span></div></nav>' +
    '<div class="container my-5">' +
    '<div class="row g-4">' +
    '<div class="col-md-6">' +
    '<div class="card feature-card shadow-sm p-4">' +
    '<h4 class="fw-bold mb-3">Quick Task / Note Adder</h4>' +
    '<form id="taskForm" novalidate>' +
    '<div class="mb-3">' +
    '<label class="form-label">Title</label>' +
    '<input type="text" id="titleInput" class="form-control" placeholder="Kam se kam 3 letters likhein" />' +
    '<div id="errorMsg" class="text-danger small mt-1"></div>' +
    '</div>' +
    '<div class="mb-3">' +
    '<label class="form-label">Priority</label>' +
    '<select id="priorityInput" class="form-select">' +
    '<option value="Normal">Normal</option>' +
    '<option value="High">High</option>' +
    '</select>' +
    '</div>' +
    '<button type="submit" class="btn btn-primary pulse-btn">Add Item</button>' +
    '<button type="button" id="themeBtn" class="btn btn-outline-secondary ms-2">Toggle Card Accent</button>' +
    '</form>' +
    '</div>' +
    '</div>' +
    '<div class="col-md-6">' +
    '<div class="card feature-card shadow-sm p-4">' +
    '<h4 class="fw-bold mb-3">Added Items (<span id="count">0</span>)</h4>' +
    '<ul id="itemList" class="list-group"></ul>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '<script>' +
    'const form = document.getElementById("taskForm");' +
    'const titleInput = document.getElementById("titleInput");' +
    'const priorityInput = document.getElementById("priorityInput");' +
    'const errorMsg = document.getElementById("errorMsg");' +
    'const itemList = document.getElementById("itemList");' +
    'const countSpan = document.getElementById("count");' +
    'const themeBtn = document.getElementById("themeBtn");' +
    'let total = 0;' +
    'form.addEventListener("submit", function(e) {' +
    '  e.preventDefault();' +
    '  const val = titleInput.value.trim();' +
    '  if (val.length < 3) {' +
    '    errorMsg.textContent = "Please enter at least 3 characters.";' +
    '    return;' +
    '  }' +
    '  errorMsg.textContent = "";' +
    '  const li = document.createElement("li");' +
    '  li.className = "list-group-item d-flex justify-content-between align-items-center";' +
    '  li.innerHTML = "<span><strong>" + val + "</strong> <small class=\\"text-muted\\">(" + priorityInput.value + ")</small></span>";' +
    '  const delBtn = document.createElement("button");' +
    '  delBtn.className = "btn btn-sm btn-outline-danger";' +
    '  delBtn.textContent = "Remove";' +
    '  delBtn.onclick = function() { li.remove(); total--; countSpan.textContent = total; };' +
    '  li.appendChild(delBtn);' +
    '  itemList.appendChild(li);' +
    '  total++;' +
    '  countSpan.textContent = total;' +
    '  titleInput.value = "";' +
    '});' +
    'themeBtn.addEventListener("click", function() {' +
    '  document.body.classList.toggle("bg-dark");' +
    '  document.body.classList.toggle("bg-light");' +
    '});' +
    '</script>' +
    '</body>' +
    '</html>'
  );
});

app.listen(PORT, () => {
  console.log('Task 4 running at http://localhost:' + PORT);
});
