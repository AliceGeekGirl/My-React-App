# OpenBoard em React

## Integrantes
Alice da Cruz Justi    
GitHub: AliceGeekGirl

Beatriz Sartor Perego  
GitHub: BeatrizSartorPerego

## Como rodar
1. npm install

2. npm run dev
   
3. Abrir http://localhost:5173

## Requisitos funcionais 
- [x] RF1 Home do OpenBoard
- [x] RF2 Vagas vindas da API
- [x] RF3 Newsletter
- [x] RF4 Filtros e título da aba
- [x] RF5 Busca por cargo
- [x] RF6 Detalhe da vaga e navegação
- [x] RF7 Cadastro de vaga
- [x] RF8 Vaga cadastrada fica salva

## Passo a passo de testes

1. **Lista inicial e responsividade:** abra `http://localhost:5173` e confirme as 7 vagas iniciais carregadas do `vagas.json`. Abra o DevTools (`F12`), ative o modo celular em **375 px** e verifique se não há rolagem horizontal.

2. **Filtros e busca:** marque filtros de tipo e área, pesquise por um cargo no campo de busca e observe o contador e o título da aba atualizando (`N vagas - OpenBoard`). Clique em **limpar** para restaurar a lista.

3. **Newsletter:** teste um e-mail inválido (ex.: `abc`) para ver a mensagem de erro sem recarregar a página; depois teste um válido (ex.: `ana@mail.com`) para ver a confirmação.

4. **Detalhes da vaga e rota 404:** clique em **Ver vaga** (`/vagas/1`) e volte para a lista. Teste um ID inexistente (`/vagas/999`) e uma rota inválida (`/erro`) para validar a tela 404.

5. **Cadastro e persistência:** acesse `/publicar`, tente enviar vazio para validar os campos obrigatórios, preencha os 7 campos e publique. Atualize a página com `F5` na Home para confirmar que a vaga continua salva no `localStorage`.

6. **Resetar vagas cadastradas (voltar ao estado inicial):**
   - Com `http://localhost:5173` aberto, pressione **`F12`** para abrir o DevTools.
   - Acesse a aba **Application** (ou **Aplicativo**) -> **Storage** -> **Local Storage** -> `http://localhost:5173`.
   - Clique com o botão direito em `http://localhost:5173` e selecione **Clear** (Limpar).
   - Pressione **`F5`** para recarregar a página e confirmar apenas as 7 vagas originais.
