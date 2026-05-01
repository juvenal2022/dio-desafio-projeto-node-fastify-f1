import { FastifyInstance } from "fastify";
import cors from "@fastify/cors";

export default async function (app: FastifyInstance) {
    app.register(cors, {
        origin: "*",
        methods: ["GET"],
    });
}