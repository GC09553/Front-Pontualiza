import ColunaEsq from '../../components/ColunaEsq/ColunaEsq';
import FormLogin from '../../components/FormLogin/FormLogin';

import type { ILoginDTO } from '../../types/auth.types';
import authService from '../../services/authService';

import './Login.css';
import { useState } from 'react';

interface LoginProps {
  onNavigate?: (rota: string) => void;
}

export default function Login({ onNavigate }: LoginProps) {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin(data: ILoginDTO) {
    try{
      setError("");
      setLoading(true);
      
      const usuario = await authService.login(data);

      if (usuario.tipo === "admin") {

        onNavigate?.("admin");

      } else {

        onNavigate?.("funcionario");

      }
      
    }catch(error){
      console.error("Erro ao fazer login:", error);

      setError("Email ou senha incorretos.");
    }finally{
      setLoading(false);
    }
  }
  return (
    <div className="login-page-container">
      <ColunaEsq
        titulo="Sua jornada começa aqui."
        subtitulo="Acesse sua conta para acompanhar seus registros de ponto com segurança, agilidade e transparência."
      />

      <main className="login-lado-direito">
        <div className="login-conteudo-central">
          <FormLogin 
            onNavigate={onNavigate} 
            onSubmit={handleLogin}
            error={error}
            loading={loading}
          />

          <footer className="login-rodape">
            <span>© 2026 Pontualiza</span>
            <span className="ponto-separador">·</span>
            <a href="#privacidade">Privacidade e segurança</a>
          </footer>
        </div>
      </main>
    </div>
  );
}