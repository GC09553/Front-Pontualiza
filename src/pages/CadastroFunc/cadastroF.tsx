import './style.css';
import ColunaEsquerda from '../../components/ColunaEsq/ColunaEsq';
import FormularioFunc from '../../components/FormFunc/FormFunc';

import funcService from '../../services/funcService';
import type { IcreateFuncDTO } from '../../types/func.types';

import cargoService from '../../services/cargoService';
import type { Icargo } from '../../types/cargo.types';

import { useState, useEffect } from 'react';

interface CadastroFuncProps {
  onNavigate?: (rota: string) => void;
}

export default function CadastroFunc({ onNavigate }: CadastroFuncProps) {
  const[cargos, setCargos] = useState<Icargo[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingCargos, setLoadingCargos] = useState(true);

  async function loadCargos() {

    try {
      setError("");

      const data = await cargoService.getCargosAtivos();

      setCargos(data);

    } catch {
        setError("Erro ao carregar cargos.");

    } finally {
        setLoadingCargos(false);
    }
  }

  useEffect(() => {
        void loadCargos();
    }, []);

    async function handleCreateFunc(data: IcreateFuncDTO) {

      try {
        setError("");
        setLoading(true);

        await funcService.createFunc(data);

        onNavigate?.("login");

      } catch (error){
        console.error("Erro ao cadastrar funcionário", error)
        setError("Erro ao cadastrar funcionário.");

      } finally {
        setLoading(false);
      }
    }

  return (
    <div className="container-tela">
      <ColunaEsquerda
        titulo="Sua equipe, conectada desde o primeiro dia."
        subtitulo="Crie um acesso individual, seguro e sempre vinculado à empresa."
      />
      <FormularioFunc 
        onNavigate={onNavigate} 
        onSubmit={handleCreateFunc}
        cargos={cargos}
        error={error}
        loading={loading}
        loadingCargos={loadingCargos}
        />
    </div>
  );
}