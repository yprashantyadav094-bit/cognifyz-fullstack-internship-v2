const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('index', { submittedUser: null });
})
app.post('/submit', (req, res) => {
  const { name, email } = req.body;
  res.render('index', { submittedUser: { name, email } });
});

app.listen(PORT, () => {
  console.log(`Task 1 running at http://localhost:${PORT}`);
});
