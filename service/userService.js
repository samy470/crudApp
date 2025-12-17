const fs = require('fs');

const getAllUsers = async (req, res) => {
    return new Promise((resolve, reject) => {
        fs.readFile('db.json', 'utf-8', (err, data) => {
            if (err) {
                reject("error reading file");
                return;
            }
            if (!data) {
                reject("no products");
                return;
            }

            const db = JSON.parse(data).users;
            let allData = [];
            if (db.length > 0) {
                allData = db
            }
            resolve(allData);
        });
    });
}

const addUser = (req, res) => {
    const { username, password } = req.body;
    fs.readFile('db.json', 'utf-8', (err, data) => {

        if (err) {
            return res.status(500).json({ message: "error reading file" })
        }
        if (!data) {
            return res.status(500).json({ message: "no products" })
        }
        db = JSON.parse(data)
        const userExists = db.users.find(user => user.username === username);
        if (userExists) {
            return res.status(400).json({ message: "user already exists" });
        }
        const newUsers = {
            id: parseInt(db.users[db.users.length - 1].id) + 1,
            username, password
        }
        db.users.push(newUsers);
        fs.writeFile('db.json', JSON.stringify(db, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ message: "error writing file" })
            }
            res.status(201).json({ message: "user added" });
        })
    })
}

const updateUser = (req, res) => {
    const id = Number(req.params.id);
    let db = JSON.parse(fs.readFileSync('db.json'));

db.users = db.users.map(user => 
    user.id === id ? { ...user, ...req.body } : user
);

    fs.writeFile('db.json', JSON.stringify(db, null, 2), (err) => {
        if (err) return res.status(500).send('Error');
        return
    });
};

const removeUser = (req, res) => {
    fs.readFile('db.json', 'utf8', (err, data) => {
        const id = Number(req.params.id);
        let db = {};
        if (data.trim() !== '') db = JSON.parse(data);
        const users = db.users || [];
        const filteredUsers = users.filter(user => user.id !== id);
        db.users = filteredUsers;

        fs.writeFile('db.json', JSON.stringify(db, null, 2), 'utf8', (err) => {
            if (err) {
                res.status(500).send('Error clearing database file');
                return;
            }
            return;
        });
    })
}

module.exports = { addUser, getAllUsers, updateUser, removeUser };