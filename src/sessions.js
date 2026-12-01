const session = require('express-session');
const pgStore = require('connect-pg-simple')(session);
const pool = require('./db');


const sess = session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true, 
        sameSite: 'lax',
        maxAge: 1000 * 60 * 60 * 24,
    },
    store: new pgStore({
        pool,
        schemaName: 'core', tableName: 'sessions',
    }),
});

module.exports = sess;