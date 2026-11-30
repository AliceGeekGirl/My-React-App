//Importa o hook useState do React para gerenciar estados locais do componente
import { useState } from "react";
//Importa o componente Hero de um arquivo local chamado Hero.js/jsx
import Hero from "./Hero";

//Define o componente funcional News
function News() {

  //Cria o estado "email" (valor inicial vazio) e a função para atualizá-lo
  const [email, setEmail] = useState("");

  //Cria o estado "erro" para armazenar mensagens de validação
  const [erro, setErro] = useState("");
  
  //Cria o estado "inscritoEmail" para guardar o e-mail após o cadastro bem-sucedido
  const [inscritoEmail, setInscritoEmail] = useState("");

  //Função auxiliar que verifica se o texto digitado tem formato válido de e-mail
  function emailValido(valor) {

    //Remove espaços nas pontas (.trim) e testa contra uma expressão regular (regex) de e-mail
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim());
  }

  //Função executada quando o formulário é enviado
  function lidarComEnvio(evento) {

    //Evita o comportamento padrão do navegador de recarregar a página ao enviar o form
    evento.preventDefault();

    //Verifica se o e-mail atual é inválido
    if (!emailValido(email)) {

      //Define a mensagem de erro caso seja inválido
      setErro("Digite um e-mail válido (ex.: ana@mail.com).");
      
      //Interrompe a execução da função aqui
      return;
    }

    //Limpa qualquer mensagem de erro anterior
    setErro("");

    //Salva o e-mail válido (sem espaços extras) como inscrito
    setInscritoEmail(email.trim());

    //Limpa o campo de texto do formulário
    setEmail("");
  }

  //Retorna a estrutura JSX (interface visual) do componente
  return (

    //Renderiza o componente Hero passando título e subtítulo via props
    <Hero titulo="Vagas novas, toda quinta-feira" subtitulo="Um resumo curto das melhores vagas em startups direto no seu inbox.">
      {/* Container principal da área de cadastro */}
      <div className="cadastro">
        {/* Renderização condicional: se houver um e-mail inscrito, mostra a mensagem de sucesso; caso contrário, mostra o formulário */}
        {inscritoEmail ? (
          // Bloco exibido após o cadastro ser concluído
          <div>
            {/* Exibe o e-mail que acabou de ser cadastrado */}
            <p>E-mail cadastrado com sucesso: {inscritoEmail}</p>
            {/* Botão que limpa o estado "inscritoEmail", fazendo o formulário voltar a aparecer */}
            <button type="button" className="btn" onClick={() => setInscritoEmail("")}>Cadastrar outro e-mail</button>
          </div>
        ) : (
          // Formulário exibido inicialmente; noValidate desativa a validação nativa do navegador para usar a nossa
          <form onSubmit={lidarComEnvio} noValidate>
            {/* Campo de entrada para o e-mail */}
            <input
              type="email" // Define o tipo do input como e-mail (ajuda em teclados móveis)
              placeholder="seu@mail.com" // Texto de exemplo exibido quando o campo está vazio
              aria-label="E-mail para newsletter" // Descrição de acessibilidade para leitores de tela
              value={email} // Controla o valor do input através do estado "email"
              onChange={(evento) => { setEmail(evento.target.value); setErro(""); }} // Atualiza o estado a cada digitação e limpa erros
            />
            {/* Botão que dispara o envio (onSubmit) do formulário */}
            <button type="submit" className="btn">Assinar</button>
            {/* Se existir texto em "erro", renderiza o parágrafo com alerta de acessibilidade */}
            {erro && <p role="alert">{erro}</p>}
          </form>
        )}
      </div>
    </Hero>
  );
}

//Exporta o componente News como padrão para poder ser importado em outros arquivos
export default News;