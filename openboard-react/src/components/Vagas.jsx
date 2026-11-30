//Importa o hook useEffect do React para lidar com efeitos colaterais (como alterar o título da aba)
import { useEffect } from "react";
//Importa o componente filho que será responsável por exibir o card individual de cada vaga
import VagaCard from "./VagaCard";

//Declara o componente funcional Vagas recebendo a lista de vagas e os estados/funções de filtro via props
function Vagas({ vagas, tipoSelecionado, setTipoSelecionado, areaSelecionada, setAreaSelecionada, buscaCargo, setBuscaCargo }) {

  //Cria um novo array contendo apenas as vagas que passam por todos os critérios de filtro
  const vagasFiltradas = vagas.filter((vaga) => {

    //Verifica se nenhum tipo foi selecionado OU se o tipo da vaga é igual ao selecionado
    const combinaTipo = !tipoSelecionado || vaga.tipo === tipoSelecionado;

    //Verifica se nenhuma área foi selecionada OU se a área da vaga é igual à selecionada
    const combinaArea = !areaSelecionada || vaga.area === areaSelecionada;

    //Verifica se o texto digitado na busca está contido no cargo da vaga (ignorando maiúsculas/minúsculas)
    const combinaCargo = vaga.cargo.toLowerCase().includes(buscaCargo.toLowerCase());

    //Mantém a vaga na lista final somente se ela atender às três condições simultaneamente
    return combinaTipo && combinaArea && combinaCargo;
  });

  //Executa um efeito colateral toda vez que a quantidade de vagas filtradas mudar
  useEffect(() => {

    //Atualiza o título da aba do navegador exibindo a contagem atual de vagas
    document.title = `${vagasFiltradas.length} vagas | OpenBoard`;
  }, [vagasFiltradas.length]); // Array de dependências: dispara o efeito apenas quando esse valor mudar

  //Função auxiliar para resetar todos os filtros para o estado vazio inicial
  function limparFiltros() {

    //Limpa o filtro de tipo de vaga
    setTipoSelecionado("");

    //Limpa o filtro de área de atuação
    setAreaSelecionada("");

    //Limpa o texto da barra de busca por cargo
    setBuscaCargo("");
  }

  //Retorna a estrutura JSX (interface visual) que será renderizada na tela
  return (

    //Container principal da página
    <main className="conteudo">
      {/* Seção principal onde ficam a busca e a listagem das vagas */}
      <section className="vagas">
        {/* Cabeçalho da seção de vagas */}
        <div className="vagas__header">
          {/* Título da seção */}
          <h2>Últimas Vagas</h2>
          {/* Exibe o contador de vagas tratando singular ("vaga") e plural ("vagas") */}
          <span>{vagasFiltradas.length} {vagasFiltradas.length === 1 ? "vaga" : "vagas"}</span>
        </div>

        {/* Rótulo que envolve o campo de texto para busca */}
        <label className="busca-cargo">
          Buscar por cargo:
          {/* Campo de input controlado pelo estado buscaCargo */}
          <input
            type="search" // Define o tipo semântico de campo de pesquisa
            placeholder="Ex.: Designer, estágio..." // Texto de exemplo exibido quando o campo está vazio
            value={buscaCargo} // Vincula o valor exibido no input ao estado atual
            onChange={(evento) => setBuscaCargo(evento.target.value)} // Atualiza o estado a cada tecla digitada
          />
        </label>

        {/* Renderização condicional: verifica se a lista filtrada está vazia */}
        {vagasFiltradas.length === 0 ? (
          // Exibe esta mensagem caso nenhuma vaga corresponda aos filtros
          <p>Nenhuma vaga encontrada com esses filtros.</p>
        ) : (
          // Caso existam vagas, percorre o array e renderiza um componente VagaCard para cada item
          vagasFiltradas.map((vaga) => <VagaCard key={vaga.id} vaga={vaga} />)
        )}
      </section>

      {/* Barra lateral destinada aos controles de filtragem */}
      <aside className="filtros">
        {/* Cabeçalho da barra de filtros */}
        <div className="filtros__header">
          {/* Título do painel lateral */}
          <h3>Filtros</h3>
          {/* Botão que aciona a função limparFiltros ao ser clicado */}
          <button type="button" onClick={limparFiltros}>limpar</button>
        </div>

        {/* Bloco de filtros por tipo de contratação */}
        <div className="filtros__itens">
          {/* Subtítulo do grupo de filtros */}
          <p>Tipo de vaga</p>
          {/* Percorre a lista fixa de tipos para gerar um checkbox para cada opção */}
          {["Efetivo", "Estágio", "Temporário"].map((tipo) => (
            // Rótulo do checkbox usando o próprio texto como chave única (key)
            <label key={tipo}>
              {/* Caixa de seleção que funciona como toggle (marca/desmarca) */}
              <input
                type="checkbox" // Define o input como caixa de seleção
                checked={tipoSelecionado === tipo} // Marca o checkbox se este tipo for o selecionado no estado
                onChange={() => setTipoSelecionado(tipoSelecionado === tipo ? "" : tipo)} // Se já estava marcado, desmarca (""); senão, seleciona este tipo
              /> {tipo} {/* Exibe o nome da opção ao lado da caixa */}
            </label>
          ))}
        </div>

        {/* Bloco de filtros por área de atuação */}
        <div className="filtros__itens">
          {/* Subtítulo do grupo de filtros */}
          <p>Área</p>
          {/* Percorre a lista fixa de áreas para gerar um checkbox para cada opção */}
          {["Engenharia", "Design", "Gestão"].map((area) => (
            // Rótulo do checkbox usando o nome da área como chave única (key)
            <label key={area}>
              {/* Caixa de seleção que funciona como toggle (marca/desmarca) */}
              <input
                type="checkbox" // Define o input como caixa de seleção
                checked={areaSelecionada === area} // Marca o checkbox se esta área for a selecionada no estado
                onChange={() => setAreaSelecionada(areaSelecionada === area ? "" : area)} // Se já estava marcada, desmarca (""); senão, seleciona esta área
              /> {area} {/* Exibe o nome da área ao lado da caixa */}
            </label>
          ))}
        </div>
      </aside>
    </main>
  );
}

//Exporta o componente Vagas como padrão para que possa ser importado em outros arquivos
export default Vagas;