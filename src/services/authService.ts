import AdminService from "./adminService";
import FuncService from "./funcService";

import type {ILoginDTO,IUsuarioLogado} from "../types/auth.types";

export class AuthService {

    private readonly senhaMock = "12345678";

    public async login(data: ILoginDTO): Promise<IUsuarioLogado> {

        if (data.senha !== this.senhaMock) {
            throw new Error("E-mail ou senha incorretos.");
        }

        const email = data.email.trim().toLowerCase();

        const admins = await AdminService.getAdmin();

        const admin = admins.find(
            (admin) => admin.email.toLowerCase() === email
        );

        if (admin) {

            const usuario: IUsuarioLogado = {
                ...admin,
                tipo: "admin"
            };

            sessionStorage.setItem(
                "usuarioLogado",
                JSON.stringify(usuario)
            );

            return usuario;
        }

        const funcionarios = await FuncService.getFunc();

        const funcionario = funcionarios.find(
            (funcionario) =>
                funcionario.email.toLowerCase() === email
        );

        if (funcionario) {

            const usuario: IUsuarioLogado = {
                ...funcionario,
                tipo: "funcionario"
            };

            sessionStorage.setItem(
                "usuarioLogado",
                JSON.stringify(usuario)
            );

            return usuario;
        }

        throw new Error("E-mail ou senha incorretos.");
    }

    public getUsuarioLogado(): IUsuarioLogado | null {

        const usuario = sessionStorage.getItem("usuarioLogado");

        return usuario ? JSON.parse(usuario) : null;
    }

    public logout(): void {

        sessionStorage.removeItem("usuarioLogado");
    }
}

export default new AuthService();