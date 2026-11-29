// Busca as vagas do arquivo JSON e também as vagas cadastradas pelo usuário.
const CHAVE_VAGAS = "vagas-cadastradas";

export async function buscarVagas() {
  const resposta = await fetch("/api/vagas.json");

  if (!resposta.ok) {
    throw new Error("Não foi possível carregar as vagas.");
  }

  const vagasArquivo = await resposta.json();
  const vagasSalvas = JSON.parse(localStorage.getItem(CHAVE_VAGAS) || "[]");

  return [...vagasSalvas, ...vagasArquivo];
}

// Busca uma vaga pelo ID, incluindo as vagas cadastradas no navegador.
export async function buscarVaga(id) {
  const vagas = await buscarVagas();
  const vagaEncontrada = vagas.find((vaga) => Number(vaga.id) === Number(id));

  if (!vagaEncontrada) {
    throw new Error("Vaga não encontrada.");
  }

  return vagaEncontrada;
}

// Salva uma nova vaga no navegador para que ela continue existindo após atualizar.
export function salvarVaga(vaga) {
  const vagasSalvas = JSON.parse(localStorage.getItem(CHAVE_VAGAS) || "[]");
  const novaVaga = { ...vaga, id: vaga.id || Date.now(), publicada: "Agora" };
  localStorage.setItem(CHAVE_VAGAS, JSON.stringify([novaVaga, ...vagasSalvas]));
  return novaVaga;
}
