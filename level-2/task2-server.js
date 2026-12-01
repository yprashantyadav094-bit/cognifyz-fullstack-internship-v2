const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const submissions = [];

app.get('/', (req, res) => {
  res.render('index', {
    error: null,
    submittedUser: null,
    submissions
  });
});

app.post('/submit', (req, res) => {
  const name = (req.body.name || '').trim();
  const email = (req.body.email || '').trim();
  const age = Number(req.body.age);

  if (!name || !email || !email.includes('@')) {
    return res.status(400).render('index', {
      error: 'Please enter a valid name and email address.',
      submittedUser: null,
      submissions
    });
  }

  if (req.body.age !== undefined && req.body.age !== '' && (Number.isNaN(age) || age < 1 || age > 120)) {
    return res.status(400).render('index', {
      error: 'Age must be a valid number between 1 and 120.',
      submittedUser: null,
      submissions
    });
  }

  const entry = {
    name,
    email,
    age: req.body.age ? age : null,
    createdAt: new Date().toISOString()
  };

  submissions.push(entry);

  res.render('index', {
    error: null,
    submittedUser: entry,
    submissions
  });
});

app.listen(PORT, () => {
  console.log(`Task 2 server running at http://localhost:${PORT}`);
});
