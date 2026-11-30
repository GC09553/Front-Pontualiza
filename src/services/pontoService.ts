import { api } from "./api";

import type { IcreatePontoDTO, Iponto} from "../types/ponto.types";

class PontoService {

    public async createPonto(data: IcreatePontoDTO): Promise<Iponto> {

        const registroPonto = await api.post<Iponto>(
            "/funcionario_ponto",
            data
        );

        return registroPonto.data;
    }

    public async getPonto(): Promise<Iponto[]> {

        const pontos = await api.get<Iponto[]>(
            "/funcionario_ponto"
        );

        return pontos.data;
    }

    public async getPontoByFuncId(id: string): Promise<Iponto[]> {

        const ponto = await api.get<Iponto[]>(
            `/funcionario_ponto/${id}`
        );

        return ponto.data;
    }
}

export default new PontoService();