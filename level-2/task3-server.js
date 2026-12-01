const express = require('express');
const path = require('path');

const app = express();
const PORT = 3002;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.send(
    '<!DOCTYPE html>' +
    '<html lang="en">' +
    '<head>' +
    '<meta charset="UTF-8" />' +
    '<meta name="viewport" content="width=device-width, initial-scale=1.0" />' +
    '<title>Task 3 - Advanced CSS & Responsive Design</title>' +
    '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet" />' +
    '<link rel="stylesheet" href="/styles.css" />' +
    '</head>' +
    '<body class="bg-light">' +
    '<nav class="navbar navbar-expand-lg navbar-dark bg-dark">' +
    '<div class="container"><a class="navbar-brand fw-bold" href="#">Cognifyz Task 3</a></div>' +
    '</nav>' +
    '<header class="hero-banner text-center">' +
    '<div class="container">' +
    '<h1 class="display-5 fw-bold">Responsive Web Design</h1>' +
    '<p class="lead mt-2">Bootstrap Grid, Custom CSS Transitions & Keyframe Animations</p>' +
    '<a href="#features" class="btn btn-light btn-lg mt-3 pulse-btn">Explore Features</a>' +
    '</div>' +
    '</header>' +
    '<main id="features" class="container my-5">' +
    '<div class="row g-4">' +
    '<div class="col-md-4"><div class="card feature-card shadow-sm h-100 p-3"><div class="card-body"><h5 class="card-title fw-bold">Responsive Layout</h5><p class="card-text text-muted">Mobile, tablet aur desktop screens ke hisaab se automatic adjust hota hai.</p></div></div></div>' +
    '<div class="col-md-4"><div class="card feature-card shadow-sm h-100 p-3"><div class="card-body"><h5 class="card-title fw-bold">Smooth Animations</h5><p class="card-text text-muted">CSS keyframes aur hover transitions se modern aur interactive feel milta hai.</p></div></div></div>' +
    '<div class="col-md-4"><div class="card feature-card shadow-sm h-100 p-3"><div class="card-body"><h5 class="card-title fw-bold">Bootstrap + Custom CSS</h5><p class="card-text text-muted">Bootstrap 5 components aur external styles.css ka clean combination.</p></div></div></div>' +
    '</div>' +
    '</main>' +
    '<footer class="bg-dark text-white text-center py-3"><small>Built by Prashant Kumar Yadav — Level 2, Task 3</small></footer>' +
    '</body>' +
    '</html>'
  );
});

app.listen(PORT, () => {
  console.log('Task 3 running at http://localhost:' + PORT);
});
