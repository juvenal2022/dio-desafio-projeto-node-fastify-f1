import { drivers } from "../data/drivers";
import { DriverParams } from "../types/driver";

export async function getDrivers(req: any, res: any) {
    res.type("application/json").code(200);
    return {drivers};
};

export async function getDriverById(req: {params: DriverParams}, res: any) {
    const id = parseInt(req.params.id);
    const driver = drivers.find((d) => d.id === id);

    if (!driver) {
        res.code(404);
        return {message: "Driver Not Found"};
    }
    res.code(200);
    return {driver};
};