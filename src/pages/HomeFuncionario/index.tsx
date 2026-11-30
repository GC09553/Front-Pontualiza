import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import './styles.css';

import { Sidebar } from '../../components/Sidebar/index';
import type { MenuItem } from '../../components/Sidebar/index';

import { Navbar } from '../../components/Navbar';

import {PainelPontoFuncionario} from '../../components/PainelPontoFuncionario/PainelPontoFuncionario';

import {
  HistoricoPontoFuncionario,
  type RegistroPonto
} from '../../components/HistoricoPontoFuncionario/HistoricoPontoFuncionario';

import authService from '../../services/authService';
import pontoService from '../../services/pontoService';

import type {Iponto,IorigemDoRegistro,IcreatePontoDTO} from '../../types/ponto.types';

import { Home as HomeIcon,Clock, Calendar, FileText,UserRound} from 'lucide-react';

export function HomeFuncionario() {

  const navigate = useNavigate();
  const [funcionario] = useState(() => {
    const usuario = authService.getUsuarioLogado();

    return usuario?.tipo === "funcionario"
      ? usuario
      : null;
  });

  const [pontos, setPontos] = useState<Iponto[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [carregandoPontos, setCarregandoPontos] =
    useState(true);
  const [historicoCarregado, setHistoricoCarregado] =
    useState(false);
  const registrandoRef = useRef(false);
  const [dataSelecionada, setDataSelecionada] =
    useState<any>(new Date());

  const menuFuncionario: MenuItem[] = [
    {
      label: 'Início',
      icon: <HomeIcon size={20} />,
      ativo: true
    },
    {
      label: 'Meu ponto',
      icon: <Clock size={20} />
    },
    {
      label: 'Calendário',
      icon: <Calendar size={20} />
    },
    {
      label: 'Histórico',
      icon: <FileText size={20} />
    },
    {
      label: 'Perfil',
      icon: <UserRound size={20} />
    }
  ];

  useEffect(() => {

    if (!funcionario) {
      navigate("/", { replace: true });
      return;
    }

    const funcionarioId = funcionario._id;

    let cancelado = false;

    async function carregarPontos() {

      try {

        setCarregandoPontos(true);
        setError("");

        const dados =
          await pontoService.getPontoByFuncId(
            funcionarioId
          );

        if (!cancelado) {
          setPontos(dados);
          setHistoricoCarregado(true);
        }

      } catch (error) {

        console.error(error);

        if (!cancelado) {
          setError("Erro ao consultar registros.");
        }

      } finally {

        if (!cancelado) {
          setCarregandoPontos(false);
        }
      }
    }

    void carregarPontos();

    return () => {
      cancelado = true;
    };

  }, [funcionario, navigate]);

  const pontosOrdenados = [...pontos].sort(
    (a, b) =>
      new Date(b.dataHora).getTime() -
      new Date(a.dataHora).getTime()
  );

  async function handleRegistrarPonto(origem: IorigemDoRegistro,observacao: string) {

    if (
      !funcionario ||
      loading ||
      carregandoPontos ||
      !historicoCarregado ||
      registrandoRef.current
    ) {
      return;
    }

    if (
      origem.tipoRegistro === "remoto" &&
      !origem.local?.trim()
    ) {

      setError(
        "O local é obrigatório para registros remotos."
      );

      return;
    }

    registrandoRef.current = true;

    try {

      setError("");
      setLoading(true);

      const ultimoPonto = pontosOrdenados[0];

      const tipo =
        ultimoPonto?.tipo === "Entrada"
          ? "Saída"
          : "Entrada";

      const data: IcreatePontoDTO = {

        funcionarioId: funcionario._id,
        tipo,
        origem,
        observacao

      };

      const novoPonto =
        await pontoService.createPonto(data);

      setPontos((prev) => [
        novoPonto,
        ...prev
      ]);

    } catch (error) {

      console.error("Erro ao registrar ponto:", error);

      setError("Não foi possível registrar o ponto.");

    } finally {

      setLoading(false);
      registrandoRef.current = false;

    }
  }

  const registros: RegistroPonto[] =
    pontosOrdenados.map((ponto) => ({

      tipo: ponto.tipo,

      horario: new Date(ponto.dataHora)
        .toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit"
        }),

      data: new Date(ponto.dataHora)
        .toLocaleDateString("pt-BR"),

      status: "Confirmado",

      horas: "-"

    }));

  const ultimaEntrada = registros.find(
    (registro) => registro.tipo === "Entrada"
  );

  const ultimaSaida = registros.find(
    (registro) => registro.tipo === "Saída"
  );

  const ultimoRegistro = registros[0];

  const resumo = {

    ultimaEntrada: ultimaEntrada?.horario ?? "-",

    ultimaSaida: ultimaSaida?.horario ?? "-",

    horasDia: "-",

    diasTrabalhados: String(
      new Set(
        registros
          .filter((registro) => registro.tipo === "Entrada")
          .map((registro) => registro.data)
      ).size
    ),

    ultimoRegistroTexto: ultimoRegistro
      ? `${ultimoRegistro.tipo} às ${ultimoRegistro.horario}`
      : "-"

  };

  function handleLogout() {

    authService.logout();

    navigate("/", { replace: true });

  }

  if (!funcionario) {
    return null;
  }

  const cargo =
    typeof funcionario.cargo === "object"
      ? funcionario.cargo?.nome ?? "Sem cargo"
      : "Funcionário";

  return (
    <div className="app-container">

      <Sidebar itens={menuFuncionario} onSair={handleLogout}/>

      <div className="conteudo-wrapper">

        <Navbar
          titulo="Área do Funcionário"
          nome={funcionario.nome}
          cargo={cargo}
        />

        <main className="main-content">

          <header className="saudacao">

            <h1>
              Olá, {funcionario.nome.split(" ")[0]}! 👋
            </h1>

            <p>
              Bons resultados começam com um bom
              controle de ponto.
            </p>

          </header>

          <div className="dashboard-grid">

            <PainelPontoFuncionario
              resumo={resumo}
              onRegistrarPonto={handleRegistrarPonto}
              loading={loading || carregandoPontos}
              error={error}
            />

            <HistoricoPontoFuncionario
              registros={registros}
              dataSelecionada={dataSelecionada}
              onChangeData={setDataSelecionada}
            />

          </div>

        </main>

      </div>

    </div>
  );
}

export default HomeFuncionario;