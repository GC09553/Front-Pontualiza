export interface Iadmin {
    nome: String,
    email: string,
    cnpjEmpresa: string,
    nomeEmpresa: string,
    nomeFantasia: string
}

export interface ICreateAdminDTO {
    nome: String,
    email: string,
    cnpjEmpresa: string,
    nomeEmpresa: string,
    nomeFantasia: string
}

export interface IUpdateAdminDTO {
    nome?: String,
    email?: string,
    cnpjEmpresa?: string,
    nomeEmpresa: string,
    nomeFantasia: string
}