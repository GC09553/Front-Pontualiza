import { useState } from 'react';
import { Clock, LogIn, LogOut, Calendar } from 'lucide-react';
import { Button } from '../Button/index';

import type {IorigemDoRegistro} from '../../types/ponto.types';

import './PainelPontoFuncionario.css';

interface ResumoPonto {
  ultimaEntrada: string;
  ultimaSaida: string;
  horasDia: string;
  diasTrabalhados: string;
  ultimoRegistroTexto: string;
}

interface PainelPontoFuncionarioProps {
  resumo: ResumoPonto;
  onRegistrarPonto: (origem: IorigemDoRegistro, observacao: string) => Promise<void>;
  loading: boolean;
  error: string;
}

export function PainelPontoFuncionario({resumo,onRegistrarPonto,loading,error}: PainelPontoFuncionarioProps) {

  const [tipoRegistro, setTipoRegistro] =
    useState<"presencial" | "remoto">("presencial");

  const [local, setLocal] = useState("");
  const [observacao, setObservacao] = useState("");

  async function handleSubmit() {

    if (loading) return;

    const origem: IorigemDoRegistro = {
      tipoRegistro
    };

    if (tipoRegistro === "remoto") {
      origem.local = local.trim();
    }

    await onRegistrarPonto(
      origem,
      observacao.trim()
    );
  }

  return (
    <div className="col-esquerda">

      <div className="card card-ponto">

  <div className="relogio-circulo">
    <Clock size={28} color="#1e6bb8" />
  </div>

  <h2>Registrar Ponto</h2>

  <p>Registre sua entrada ou saída do dia.</p>

  <div className="form-ponto">

  <div className="campo-ponto">

    <label>Modalidade de trabalho</label>

    <div className="modalidades-ponto">

      <label className="opcao-modalidade">
        <input
          type="radio"
          name="tipoRegistro"
          value="presencial"
          checked={tipoRegistro === "presencial"}
          onChange={() => setTipoRegistro("presencial")}
        />

        Presencial
      </label>

      <label className="opcao-modalidade">
        <input
          type="radio"
          name="tipoRegistro"
          value="remoto"
          checked={tipoRegistro === "remoto"}
          onChange={() => setTipoRegistro("remoto")}
        />

        Remoto
      </label>

    </div>

  </div>

  {tipoRegistro === "remoto" && (

    <div className="campo-ponto">

      <label htmlFor="local">
        Local de trabalho
        <span className="campo-obrigatorio"> *</span>
      </label>

      <input
        id="local"
        type="text"
        placeholder="Informe o local de trabalho"
        value={local}
        onChange={(event) =>
          setLocal(event.target.value)
        }
        required
      />

    </div>

  )}

  <div className="campo-ponto">

    <label htmlFor="observacao">
      Observação (opcional)
    </label>

    <textarea
      id="observacao"
      placeholder="Adicione uma observação"
      value={observacao}
      onChange={(event) =>
        setObservacao(event.target.value)
      }
    />

  </div>

  {error && (
    <span className="erro-ponto">
      {error}
    </span>
  )}

  <div className="botao-ponto">

    <Button onClick={handleSubmit}>
      <span className="dot"></span>

      {loading
        ? "Registrando..."
        : "Registrar Ponto"}
    </Button>

  </div>

</div>

</div>

      <div className="resumo-grid">

        <div className="card card-mini">
          <span className="mini-titulo">
            <LogIn size={14} color="#1e6bb8" />
            Última entrada
          </span>

          <strong className="mini-valor">
            {resumo.ultimaEntrada}
          </strong>

          <span className="mini-data">-</span>
        </div>

        <div className="card card-mini">
          <span className="mini-titulo">
            <LogOut size={14} color="#d9534f" />
            Última saída
          </span>

          <strong className="mini-valor">
            {resumo.ultimaSaida}
          </strong>

          <span className="mini-data">-</span>
        </div>

        <div className="card card-mini">
          <span className="mini-titulo">
            <Clock size={14} color="#28a745" />
            Horas do dia
          </span>

          <strong className="mini-valor">
            {resumo.horasDia}
          </strong>

          <span className="mini-data">
            Balanço: --
          </span>
        </div>

        <div className="card card-mini">
          <span className="mini-titulo">
            <Calendar size={14} color="#f0ad4e" />
            Dias trabalhados
          </span>

          <strong className="mini-valor">
            {resumo.diasTrabalhados}
          </strong>

          <span className="mini-data">-</span>
        </div>

      </div>

      <div className="card card-ultimo-registro">

        <p>
          <span className="dot-verde"></span>

          Último registro:{" "}

          <strong>
            {resumo.ultimoRegistroTexto}
          </strong>
        </p>

        <a href="#controle">
          Ver controle de horário →
        </a>

      </div>
    </div>
  );
}