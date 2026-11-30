import {api} from "./api";
import type { Iadmin, ICreateAdminDTO, IUpdateAdminDTO } from "../types/admin.types";
class AdminService {

    private readonly endpoint  = "/administrador";

    public async getAdmin(): Promise<Iadmin[]> {
        const admins = await api.get(this.endpoint);
        return admins.data;
    }

    public async createAdmin(data: ICreateAdminDTO): Promise<Iadmin> {
        const admin = await api.post(this.endpoint,data);
        return admin.data;
    }
}

export default new AdminService();