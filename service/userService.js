const { log } = require('console');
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
    const {username, password} = req.body;
        fs.readFile('db.json','utf-8',(err,data)=>{
            
            if (err){
                return res.status(500).json({message : "error reading file"})
            }
            if (!data){
                return res.status(500).json({message : "no products"})
            }
            db = JSON.parse(data)
            db.users.forEach(user => { 
                console.log("this is the data: ", user)
                if (user.username === username){
                    return res.status(400).json({message:"product already exists"});
                }
            });
            const newUsers = {
                id : parseInt(db.users[db.users.length-1].id) +1,
                username, password
            }
            db.users.push(newUsers);
            fs.writeFile('db.json', JSON.stringify(db,null,2),(err)=>{
                if (err){
                    return res.status(500).json({message : "error writing file"})
                }
                return res.status(201).json({message:"product added"})
})})}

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

module.exports = { addUser, getAllUsers, updateUser, removeUser };