
import { useState } from "react";
import { Link } from "react-router";
import VagaCard from "../components/VagaCard";
import { salvarVaga } from "../services/vagasService";

function CadastroPage() {
  const [formulario, setFormulario] = useState({
    cargo: "",
    empresa: "",
    descricao: "",
    salario: "",
    modelo: "",
    tipo: "",
    area: "",
  });

  const [erro, setErro] = useState("");
  const [vagaCadastrada, setVagaCadastrada] = useState(null);

  const campos = [
    { nome: "cargo", rotulo: "Cargo", tipo: "text" },
    { nome: "empresa", rotulo: "Empresa", tipo: "text" },
    { nome: "descricao", rotulo: "Descrição", tipo: "textarea" },
    { nome: "salario", rotulo: "Salário", tipo: "text" },
    {
      nome: "modelo",
      rotulo: "Modelo de trabalho",
      tipo: "select",
      opcoes: ["Remoto", "Híbrido", "Presencial"],
    },
    {
      nome: "tipo",
      rotulo: "Tipo de vaga",
      tipo: "select",
      opcoes: ["Efetivo", "Estágio", "Temporário"],
    },
    {
      nome: "area",
      rotulo: "Área",
      tipo: "select",
      opcoes: ["Engenharia", "Design", "Gestão"],
    },
  ];

  function lidarComMudanca(evento) {
    const { name, value } = evento.target;
    setFormulario({ ...formulario, [name]: value });
  }

  function lidarComEnvio(evento) {
    evento.preventDefault();

    const campoVazio = Object.values(formulario).some(
      (valor) => !valor.trim()
    );

    if (campoVazio) {
      setErro("Preencha todos os 7 campos antes de publicar.");
      return;
    }

    setErro("");
    const vaga = salvarVaga(formulario);
    setVagaCadastrada(vaga);
  }

  return (
    <section className="conteudo cadastro-page">
      {!vagaCadastrada ? (
        <form className="form-vaga" onSubmit={lidarComEnvio}>
          <h2>Publicar vaga</h2>
          <p>Preencha os campos abaixo para cadastrar uma oportunidade.</p>

          {campos.map((campo) => (
            <label key={campo.nome}>
              {campo.rotulo}

              {campo.tipo === "textarea" ? (
                <textarea
                  name={campo.nome}
                  value={formulario[campo.nome]}
                  onChange={lidarComMudanca}
                  rows="5"
                />
              ) : campo.tipo === "select" ? (
                <select
                  name={campo.nome}
                  value={formulario[campo.nome]}
                  onChange={lidarComMudanca}
                >
                  <option value="">Selecione...</option>
                  {campo.opcoes.map((opcao) => (
                    <option key={opcao} value={opcao}>
                      {opcao}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  name={campo.nome}
                  type="text"
                  value={formulario[campo.nome]}
                  onChange={lidarComMudanca}
                />
              )}
            </label>
          ))}

          {erro && <p role="alert">{erro}</p>}

          <button type="submit" className="btn">
            Cadastrar vaga
          </button>

          <Link to="/">Cancelar e voltar</Link>
        </form>
      ) : (
        <div className="form-vaga">
          <h2>Vaga publicada com sucesso!</h2>
          <p>Sua oportunidade foi cadastrada e está disponível.</p>

          <VagaCard vaga={vagaCadastrada} />

          <Link to="/">Ver outras vagas</Link>
        </div>
      )}
    </section>
  );
}

export default CadastroPage;
