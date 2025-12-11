const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();
const port = 6000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use('/', require('./controllers/useControllers'));

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});