import './cadastroE.css';
import ColunaEsq from '../../components/ColunaEsq/ColunaEsq';
import FormEmp from '../../components/FormEmp/FormEmp';

import adminService from '../../services/adminService';
import AuthService from '../../services/authService';

import type { ICreateAdminDTO } from '../../types/admin.types';
import { useState } from 'react';

interface CadastroEmpProps {
  onNavigate?: (rota: string) => void;
}

export default function CadastroEmp({ onNavigate }: CadastroEmpProps) {
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

  async function handleCreateAdmin(data: ICreateAdminDTO) {
    
    try{
      setError("");
      setLoading(true);

      await adminService.createAdmin(data);

      onNavigate?.("login");
    } catch (error){
      console.error("Erro ao cadastrar administrador:", error);

      setError("Erro ao criar administrador. Tente novamente.");
  } finally {
    setLoading(false);
  }

}
  return (
    <div className="container-tela-emp">
      <ColunaEsq
        titulo="Comece a gestão da sua empresa."
        subtitulo="Cadastre a empresa e o responsável para administrar equipes com segurança."
      />
      <FormEmp onNavigate={onNavigate} onSubmit={handleCreateAdmin} error={error} loading={loading} />
    </div>
  );
}