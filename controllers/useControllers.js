const express = require('express');
const fs = require('fs');
const userService = require('../service/userService');

const app = express();

app.get('/users', (req, res) => {
    userService.getAllUsers(req, res).then((users) => {
        console.log("users from controller: ", users);
        res.render("index", {users: users})
    })
});

app.get('/users/:id', (req, res) => {
    userService.getUser(req, res);
    res.redirect('/');
});

app.post('/users', express.json(), (req, res) => {
    userService.addUser(req, res);
    res.redirect('/');
});

app.put('/users/:id', express.json(), (req, res) => {
    userService.updateUser(req, res);
    res.redirect('/');
});

app.delete('/users/:id', (req, res) => {
    userService.removeUser(req, res);
    res.redirect('/');
});

module.exports = app;