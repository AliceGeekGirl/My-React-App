
import { useEffect, useState } from "react";
import Depoimentos from "../components/Depoimentos";
import Hero from "../components/Hero";
import News from "../components/News";
import Vagas from "../components/Vagas";
import { buscarVagas } from "../services/vagasService";

// Tela inicial da aplicação
function HomePage() {
  const [vagas, setVagas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  // Estados dos filtros
  const [tipoSelecionado, setTipoSelecionado] = useState("");
  const [areaSelecionada, setAreaSelecionada] = useState("");
  const [buscaCargo, setBuscaCargo] = useState("");

  useEffect(() => {
    async function carregarVagas() {
      try {
        setCarregando(true);
        setErro("");

        const dados = await buscarVagas();
        setVagas(dados);
      } catch {
        setErro("Não foi possível carregar as vagas no momento.");
      } finally {
        setCarregando(false);
      }
    }

    carregarVagas();
  }, []);

  return (
    <div>
      <Hero
        titulo="As melhores vagas em startups de tecnologia"
        subtitulo="Encontre oportunidades reais em empresas curadas. Sem cadastro, sem barreiras."
      >
        <a href="/publicar" className="btn">
          Publicar vaga
        </a>
      </Hero>

      {carregando && <p>Carregando vagas...</p>}

      {!carregando && erro && <p role="alert">{erro}</p>}

      {!carregando && !erro && (
        <Vagas
          vagas={vagas}
          tipoSelecionado={tipoSelecionado}
          setTipoSelecionado={setTipoSelecionado}
          areaSelecionada={areaSelecionada}
          setAreaSelecionada={setAreaSelecionada}
          buscaCargo={buscaCargo}
          setBuscaCargo={setBuscaCargo}
        />
      )}

      <News />
      <Depoimentos />
    </div>
  );
}

export default HomePage;
