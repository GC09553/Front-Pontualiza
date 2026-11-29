import {api} from "./api";
import type { Iadmin, ICreateAdminDTO, IUpdateAdminDTO } from "../types/admin.types";
class AdminService {

    private readonly endpoint  = "/administrador";

    public async getAdmin(): Promise<Iadmin[]> {
        const response = await api.get(this.endpoint);
        return response.data;
    }

    public async createAdmin(data: ICreateAdminDTO): Promise<Iadmin> {
        const response = await api.post(this.endpoint,data);
        return response.data;
    }
}

export default new AdminService();