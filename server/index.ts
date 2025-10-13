import { authRoutes } from "./routes/auth.route"
const fastify = require("fastify")
const app = fastify({logger: true})
require("dotenv").config()
const {pool: dbPool} = require("./config/connection")
const PORT = process.env.PORT || 8080

console.log(process.env)

app.register(authRoutes, { prefix: "/api/auth" });

app.get("/health", async (request:any, reply:any) => {
    try {
        const result = await dbPool.query('SELECT $1::text as message', ['Hello from Fastify and Postgres!']);
        return { 
            status: "OK", 
            message: result.rows[0].message 
        };
    } catch (err) {
        request.log.error(err);
        reply.status(500).send({ error: "Database error" });
    }
});


const start = async () => {
    try {
        const addr = await app.listen({port: PORT})
        console.log(`Server is running in ${addr}`)
    } catch (error) {
        fastify.log.error(error)
        process.exit(1)
    }
}

start()