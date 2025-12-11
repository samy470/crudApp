const express = require('express');
const fs = require('fs');
const userService = require('../service/userService');

const app = express();

app.get('/users', (req, res) => {
    userService.getUser(res, req);
});

app.get('/users/:id', (req, res) => {
    userService.getUser(req, res);
});

app.post('/users', express.json(), (req, res) => {
    userService.addUser(req, res);
});

app.put('/users/:id', express.json(), (req, res) => {
    userService.updateUser(req, res);
});

app.delete('/users/:id', (req, res) => {
    userService.removeUser(req, res);
});

module.exports = app;