const {Pool} = require("pg")

const PSQL_URL = process.env.PSQL_URL
console.log(PSQL_URL)
const pool = new Pool({
    connectionString: PSQL_URL
})

pool.connect()
    .then(() => console.log('PostgreSQL pool connected successfully!'))
    .catch((err:any) => console.error('Error connecting to pool', err.message));

module.exports = { pool }
