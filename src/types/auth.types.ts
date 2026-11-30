import type { Iadmin } from "./admin.types";
import type { Ifunc } from "./func.types";

export interface ILoginDTO {
    email: string;
    senha: string;
}

export type IUsuarioLogado =
    | (Iadmin & { tipo: "admin" })
    | (Ifunc & { tipo: "funcionario" });