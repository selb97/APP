const pg = require('pg');

const dbConnect = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
});

module.exports = dbConnect;