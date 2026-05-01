import fastify from "fastify";
import cors from "./plugins/cors";

import teamsRoutes from "./routes/teams.routers";
import driversRoutes from "./routes/drivers.routers";

export const app = fastify({logger: true});

app.register(cors);
app.register(teamsRoutes);
app.register(driversRoutes);