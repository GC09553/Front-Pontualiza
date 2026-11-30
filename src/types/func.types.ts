import type { Icargo } from "./cargo.types";

export interface IcreateFuncDTO {
    nome: string;
    email: string;
    matricula: number;
    cargo: string;
    ativo: boolean;
}

export interface Ifunc {
    _id: string;
    nome: string;
    email: string;
    matricula: number;
    cargo: string | Icargo | null;
    ativo: boolean;
}

export interface IupdateFuncDTO {
    nome?: string;
    email?: string;
    matricula?: number;
    cargo?: string;
    ativo?: boolean;
}       