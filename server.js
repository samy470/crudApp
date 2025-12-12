const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const users = require('./db.json');

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(bodyParser.json());
app.use('/', require('./controllers/useControllers'));

app.set('views', './views');
app.set('view engine', 'ejs');
app.get('/', (req, res) => {
  res.render('index', { users });
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});