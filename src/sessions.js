const session = require('express-session');
const pgStore = require('connect-pg-simple')(session);
const pool = require('./db');


const sess = session({
    //name: '__Host-sid',
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true, 
        //secure: true,
        sameSite: 'lax',
        maxAge: 1000 * 60 * 60 * 24,
        //path: '/',
    },
    store: new pgStore({
        pool,
        schemaName: 'core', tableName: 'sessions',
    }),
});

module.exports = sess;