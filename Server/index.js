require('dotenv').config();

const express = require('express');
const { resolve } = require('path');
const cors = require('cors');

const UserController = require('./controllers/UserController');
const LoginController = require('./controllers/LoginController');

const app = express();
const port = process.env.PORT || 3010;

app.use(cors());
app.use(express.json());
app.use(express.static('static'));

app.use('/api/users',  UserController);
app.use('/api/login',LoginController);

app.get('*', (req, res) => {
  res.sendFile(resolve(__dirname, '../Frontend/index.html'));
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Что-то пошло не так!' });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});