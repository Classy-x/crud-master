// const { Client } = require("pg");
const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({

    host: process.env.DB_HOST,

    port: process.env.DB_PORT,

    database: process.env.DB_NAME,

    user: process.env.DB_USER,

    password: process.env.DB_PASSWORD,

    max:100,

    idleTimeoutMillis:30000,

    connectionTimeoutMillis:2000
});

// client.connect()
//   .then(() => {
//     console.log("✅ PostgreSQL Connected");
//   })
//   .catch((err) => {
//     console.error("❌ Connection Failed");
//     console.error(err);
//   });

module.exports = pool;