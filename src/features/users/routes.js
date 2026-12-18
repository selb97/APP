const express = require('express');
const ROUTER = express.Router();


ROUTER.get('/login', (req, res) => {
    res.render('login');
});


module.exports = ROUTER;
