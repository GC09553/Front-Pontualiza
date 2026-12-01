import './FormFunc.css';

import { useState, type FormEvent } from 'react';

import type { Icargo } from '../../types/cargo.types';
import type { IcreateFuncDTO } from '../../types/func.types';

interface FormularioFuncProps {
  onNavigate?: ((rota: string) => void) | undefined;
  onSubmit: (data: IcreateFuncDTO) => Promise<void>;
  cargos: Icargo[];
  error: string;
  loading: boolean;
  loadingCargos: boolean;
}

const matriculaMock = 1234

export default function FormularioFunc({ onNavigate, onSubmit, cargos, error, loading, loadingCargos }: FormularioFuncProps) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cargo, setCargo] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>){
    event.preventDefault();

    if(!cargos.some((item) => item._id === cargo)){
      return;
    }

    const data: IcreateFuncDTO = {
      nome: nome.trim(),
      email: email.trim(),
      matricula: matriculaMock,
      cargo: cargo,
      ativo: true
    };

    await onSubmit(data);
  }
  return (
    <main className="coluna-direita">
      <div className="barra-superior-emp">
        <a
          href="#login"
          className="link-voltar"
          onClick={(e) => {
            e.preventDefault();
            if (onNavigate) onNavigate('login');
          }}
        >
          ← Voltar ao portal
        </a>
      </div>

      <div className="topo-formulario">
        <span className="bolinha-topo"></span>
        <span className="badge-topo">ATIVAÇÃO POR CONVITE AUTORIZADO</span>
        <h2>Ative seu acesso</h2>
        <p>Use o convite enviado pelo gestor para criar seu acesso vinculado à empresa.</p>
      </div>

      <div className="card-formulario">
        <form onSubmit={handleSubmit}>
          <div className="secao-convite">
            {/* <div className="caixa-icone">📱</div> */}
            <div>
              <strong>Convite autorizado</strong>
              <p>Use o link ou código enviado pelo gestor para ativar seu acesso.</p>
            </div>
          </div>

          <div className="campo">
            <label>Convite autorizado</label>
            <input type="text" placeholder="Cole o link ou código do convite" />
            <small className="aviso-campo">
              Se não recebeu o convite, peça ao gestor para reenviá-lo.
            </small>
          </div>

          <h3 className="titulo-secao">Dados essenciais</h3>

          <div className="campo">
            <label>Nome completo *</label>
            <input 
              type="text" 
              placeholder="Digite seu nome completo" 
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </div>

          <div className="linha-dupla">

          <div className="campo">
            <label htmlFor="cargo">Cargo *</label>
            <select
              id="cargo"
              value={cargo}
              onChange={(e) => setCargo(e.target.value)}
              required
            >
              <option value="" disabled>
                Selecione seu cargo
              </option>

              {cargos.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.nome}
                </option>
              ))}
            </select>

            </div>

            <div className="campo">

              <label>E-mail profissional *</label>

              <input
                type="email"
                placeholder="nome@empresa.com.br"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

            </div>
            
          </div>

          <h3 className="titulo-secao">Credenciais de acesso</h3>

          <div className="linha-dupla">
            <div className="campo">
              <label>Senha *</label>
              <input type="password" placeholder="Mínimo de 8 caracteres" />
            </div>
            <div className="campo">
              <label>Confirmar senha *</label>
              <input type="password" placeholder="Digite a senha novamente" />
            </div>
          </div>

          <small className="aviso-obrigatorio">
            - Campos obrigatórios · 8+ caracteres, maiúsculas, minúsculas, número e símbolo.
          </small>

          {error && (
            <p style={{ color: "red" }}>
              {error}
            </p>
          )}

          <button 
            type="submit" 
            className="btn-ativar"
            disabled={
              loading ||
              loadingCargos ||
              cargos.length === 0
            }
          >
            <span>
              {loading
                ? "Cadastrando..."
                : "Ativar acesso"
              }
            </span>
            <span>➔</span>
          </button>
        </form>
      </div>

      <footer className="rodape-formulario">
        <p>Já possui conta como funcionário?</p>
        <a
          href="#login"
          onClick={(e) => {
            e.preventDefault();
            if (onNavigate) onNavigate('login');
          }}
        >
          Entrar
        </a>
        <small>©️ 2026 Pontualiza · Privacidade e segurança</small>
      </footer>
    </main>
  );
}