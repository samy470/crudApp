const { log } = require('console');
const fs = require('fs');

const getUser = (req, res) => {
    const id = Number(req.params.id);
    console.log('Requested ID: ', id);
    fs.readFile('./db.json', 'utf8', (err, data) => {
        if (err) return res.status(500).send('Error reading database file');

        const users = JSON.parse(data || '[]');

        const username = req.query.username;
        if (username) {
            const user = users.find(u => u.username === username);
            if (!user) return res.status(404).send('User not found');
            return res.send(user);
        }

        if (!id) return res.send(users);

        const user = users.find(u => u.id === id);
        if (!user) return res.status(404).send('User not found');

        res.send(user);
    });
}

const addUser = (req, res) => {
    fs.readFile('db.json', 'utf8', (err, data) => {
        let users = [];
        if (data.trim() !== '') users = JSON.parse(data);

        const newId = users.length > 0 ? users[users.length - 1].id + 1 : 1;
        const newUser = { id: newId, ...req.body };

        users.push(newUser);

        fs.writeFile('db.json', JSON.stringify(users, null, 2), 'utf8', (err) => {
            if (err) {
                res.status(500).send('Error writing to database file');
                return;
            }
            res.send('Database updated successfully');
        });
    });
}

const updateUser = (req, res) => {
    console.log('Update Request Body: ', req.params);
    const id = Number(req.params.id);
    let users = JSON.parse(fs.readFileSync('db.json'));
    
    users = users.map(user => 
        user.id === id ? { ...user, ...req.body } : user
    );
    
    fs.writeFile('db.json', JSON.stringify(users, null, 2), (err) => {
        if (err) return res.status(500).send('Error');
        res.send('Updated');
    });
};

const removeUser = (req, res) => {
    fs.readFile('db.json', 'utf8', (err, data) => {
        const id = Number(req.params.id);
        let users = [];
        if (data.trim() !== '') users = JSON.parse(data);
        const filteredUsers = users.filter(user => user.id !== id);

        fs.writeFile('db.json', JSON.stringify(filteredUsers, null, 2), 'utf8', (err) => {
            if (err) {
                res.status(500).send('Error clearing database file');
                return;
            }
            res.send('Database cleared successfully');
        });
    })
}

module.exports = { addUser, getUser, updateUser, removeUser };