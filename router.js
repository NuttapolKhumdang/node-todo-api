const express = require('express');
const { getDatabase } = require('./database');
const router = express.Router();

const database = getDatabase();

router.get('/todos', (req, res, next) => {
    const query = database.prepare("SELECT * FROM todos");

    res.json(query.all())
});


router.get('/add/:title', (req, res, next) => {
    const query = database.prepare("INSERT INTO todos(title) VALUES (?)");
    query.run(req.params.title);

    res.sendStatus(201);
});

module.exports = router;
