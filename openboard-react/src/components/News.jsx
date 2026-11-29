import { useState } from "react";
import Hero from "./Hero";

function News() {
  const [email, setEmail] = useState("");
  const [erro, setErro] = useState("");
  const [inscritoEmail, setInscritoEmail] = useState("");

  function emailValido(valor) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim());
  }

  function lidarComEnvio(evento) {
    evento.preventDefault();
    if (!emailValido(email)) {
      setErro("Digite um e-mail válido (ex.: ana@mail.com).");
      return;
    }
    setErro("");
    setInscritoEmail(email.trim());
    setEmail("");
  }

  return (
    <Hero titulo="Vagas novas, toda quinta-feira" subtitulo="Um resumo curto das melhores vagas em startups direto no seu inbox.">
      <div className="cadastro">
        {inscritoEmail ? (
          <div>
            <p>E-mail cadastrado com sucesso: {inscritoEmail}</p>
            <button type="button" className="btn" onClick={() => setInscritoEmail("")}>Cadastrar outro e-mail</button>
          </div>
        ) : (
          <form onSubmit={lidarComEnvio} noValidate>
            <input
              type="email"
              placeholder="seu@mail.com"
              aria-label="E-mail para newsletter"
              value={email}
              onChange={(evento) => { setEmail(evento.target.value); setErro(""); }}
            />
            <button type="submit" className="btn">Assinar</button>
            {erro && <p role="alert">{erro}</p>}
          </form>
        )}
      </div>
    </Hero>
  );
}

export default News;
