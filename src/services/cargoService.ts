import type { Icargo, IcreateCargoDTO, IupdateCargoDTO } from "../types/cargo.types.ts";
import {api} from "./api.ts";

class cargoService {
    private readonly endPoint = "/cargo"

    public async getCargos(): Promise<Icargo[]>{
        const cargos = await api.get(this.endPoint);

        return cargos.data;
    }

    public async getCargosAtivos(): Promise<Icargo[]> {
        const cargos = await api.get(
            `${this.endPoint}/ativo`
        );

        return cargos.data;
    }

    public async createAdmin(data: IcreateCargoDTO): Promise<Icargo> {
            const cargo = await api.post(this.endPoint,data);
            return cargo.data;
        }
}

export default new cargoService();