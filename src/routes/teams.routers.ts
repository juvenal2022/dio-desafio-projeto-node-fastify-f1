import { FastifyInstance } from "fastify";
import { getTeams, getTeamsById } from "../controllers/teams.controller";
import { TeamParams } from "../types/team";

export default async function (app: FastifyInstance) {
    app.get("/teams", getTeams);
    app.get<{Params: TeamParams}>("/teams/:id", getTeamsById);
}