import { FastifyInstance } from "fastify";
import { getDrivers, getDriverById } from "../controllers/drivers.controllers";
import { DriverParams } from "../types/driver";

export default async function (app: FastifyInstance) {
    app.get("/drivers", getDrivers);
    app.get<{Params: DriverParams}>("/drivers/:id", getDriverById);
}