export interface IorigemDoRegistro {
    tipoRegistro: "presencial" | "remoto";
    local?: string;
}

export interface IcreatePontoDTO {
    funcionarioId: string;
    tipo: "Entrada" | "Saída";
    origem: IorigemDoRegistro;
    observacao?: string;
}

export interface Iponto {
    _id: string;
    funcionarioId: string;
    tipo: "Entrada" | "Saída";
    dataHora: string;
    origem: IorigemDoRegistro;
    observacao?: string;
}