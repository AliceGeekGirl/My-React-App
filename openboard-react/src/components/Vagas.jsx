import { useEffect } from "react";
import VagaCard from "./VagaCard";

// Exibe as vagas e permite combinar filtros de tipo e área.
function Vagas({ vagas, tipoSelecionado, setTipoSelecionado, areaSelecionada, setAreaSelecionada, buscaCargo, setBuscaCargo }) {
  const vagasFiltradas = vagas.filter((vaga) => {
    const combinaTipo = !tipoSelecionado || vaga.tipo === tipoSelecionado;
    const combinaArea = !areaSelecionada || vaga.area === areaSelecionada;
    const combinaCargo = vaga.cargo.toLowerCase().includes(buscaCargo.toLowerCase());
    return combinaTipo && combinaArea && combinaCargo;
  });

  useEffect(() => {
  document.title = `${vagasFiltradas.length} vagas | OpenBoard`;
}, [vagasFiltradas.length]);

  function limparFiltros() {
    setTipoSelecionado("");
    setAreaSelecionada("");
    setBuscaCargo("");
  }

  return (
    <main className="conteudo">
      <section className="vagas">
        <div className="vagas__header">
          <h2>Últimas Vagas</h2>
          <span>{vagasFiltradas.length} {vagasFiltradas.length === 1 ? "vaga" : "vagas"}</span>
        </div>

        <label className="busca-cargo">
          Buscar por cargo:
          <input
            type="search"
            placeholder="Ex.: Designer, estágio..."
            value={buscaCargo}
            onChange={(evento) => setBuscaCargo(evento.target.value)}
          />
        </label>

        {vagasFiltradas.length === 0 ? (
          <p>Nenhuma vaga encontrada com esses filtros.</p>
        ) : (
          vagasFiltradas.map((vaga) => <VagaCard key={vaga.id} vaga={vaga} />)
        )}
      </section>

      <aside className="filtros">
        <div className="filtros__header">
          <h3>Filtros</h3>
          <button type="button" onClick={limparFiltros}>limpar</button>
        </div>

        <div className="filtros__itens">
          <p>Tipo de vaga</p>
          {["Efetivo", "Estágio", "Temporário"].map((tipo) => (
            <label key={tipo}>
              <input
                type="checkbox"
                checked={tipoSelecionado === tipo}
                onChange={() => setTipoSelecionado(tipoSelecionado === tipo ? "" : tipo)}
              /> {tipo}
            </label>
          ))}
        </div>

        <div className="filtros__itens">
          <p>Área</p>
          {["Engenharia", "Design", "Gestão"].map((area) => (
            <label key={area}>
              <input
                type="checkbox"
                checked={areaSelecionada === area}
                onChange={() => setAreaSelecionada(areaSelecionada === area ? "" : area)}
              /> {area}
            </label>
          ))}
        </div>
      </aside>
    </main>
  );
}

export default Vagas;
