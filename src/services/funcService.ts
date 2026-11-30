import {api} from "./api";
import type { Ifunc, IcreateFuncDTO, IupdateFuncDTO } from "../types/func.types";

class FuncService {
    private readonly endPoint = "/funcionario"

    public async getFunc(): Promise<Ifunc[]>{
        const funcionarios = await api.get(this.endPoint);

        return funcionarios.data
    }

    public async createFunc(data: IcreateFuncDTO): Promise<Ifunc>{
        const func = await api.post(this.endPoint, data);

        return func.data;
    }
}

export default new FuncService();