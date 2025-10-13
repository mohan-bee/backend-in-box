import { FastifyInstance } from "fastify"
import { ifUserExists, register } from "../controllers/auth.controller"

export const authRoutes = async (fastify: FastifyInstance) => {
    fastify.post("/entry", ifUserExists)
    fastify.post("/register", register)
}
