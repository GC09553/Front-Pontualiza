export interface Icargo {
    _id: string;
    nome: string;
    ativo: boolean;
}

export interface IcreateCargoDTO {
    nome: string;
    ativo?: boolean;
}

export interface IupdateCargoDTO {
    nome?: string;
    ativo?: boolean;
}