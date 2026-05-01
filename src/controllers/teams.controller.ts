import { teams } from "../data/teams";
import { drivers } from "../data/drivers";
import { TeamParams } from "../types/team";

export async function getTeams(req: any, res: any) {
    res.type("application/json").code(200);
    return {teams};
};

export async function getTeamsById(req: {params: TeamParams}, res: any) {
    const id = parseInt(req.params.id);
    const team = teams.find((t) => t.id === id);

    if (!team) {
        res.code(404);
        return {message: "Team Not Found"};
    }
    res.code(200);
    return team;
};