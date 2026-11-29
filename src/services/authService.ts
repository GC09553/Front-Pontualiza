import AdminService from "./adminService";

import type { ILoginDTO } from "../types/auth.types";
import type { Iadmin } from "../types/admin.types";

export class AuthService {

    private readonly senhaMock = "12345678";

    public async login(data: ILoginDTO): Promise<Iadmin> {

        const admins = await AdminService.getAdmin();

        const admin = admins.find(
            (admin) =>
                admin.email.toLowerCase() ===
                data.email.trim().toLowerCase()
        );

        if (!admin || data.senha !== this.senhaMock) {
            throw new Error("E-mail ou senha incorretos.");
        }

        sessionStorage.setItem(
            "usuarioLogado",
            JSON.stringify(admin)
        );

        return admin;
    }

    public getUsuarioLogado(): Iadmin | null {

        const usuario = sessionStorage.getItem("usuarioLogado");

        return usuario ? JSON.parse(usuario) : null;
    }

    public logout(): void {

        sessionStorage.removeItem("usuarioLogado");
    }
}

export default new AuthService();