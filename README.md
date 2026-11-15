# MedidaÚnica — Front-end do consumidor (Fase 1)

Aplicativo web do **consumidor** do MedidaÚnica: o usuário cadastra uma única vez suas medidas corporais (busto, tórax, cintura, quadril, coxa e número do calçado) e recebe um **código de acesso** aleatório (`MU-XXXX-XXXX`). Em qualquer e-commerce parceiro, basta informar o código e a loja consulta as medidas pela API pública.

Este repositório é a entrega da **Fase 1** do trabalho da disciplina integradora do curso de Análise e Desenvolvimento de Sistemas (PUCRS Online): cadastro, login, registro das medidas e consulta do código. O back-end (ASP.NET Core) já existe; este projeto apenas o consome.

> **Importante:** este front-end **depende do back-end**. Ele só é utilizável com a API do MedidaÚnica rodando em `localhost` (padrão `http://localhost:7080`). Sem a API no ar, as telas de login, cadastro e medidas mostram "Não foi possível falar com o servidor". Suba o back-end **antes** de rodar o front (repositório: https://github.com/anabiax/pucrs-disciplinaintegradora-medidaunica-api).

## 1. Tecnologias e justificativa da stack

| Tecnologia | Uso |
|---|---|
| React + JavaScript (Vite) | SPA componentizada |
| `react-router-dom` | Navegação e rotas protegidas |
| `axios` | Chamadas HTTP, com instância única e interceptors |
| CSS puro | Variáveis CSS (`tokens.css`) e um `.css` por componente/página |
| ESLint (template do Vite) | Qualidade de código |

**Por que essa stack**

- SPA componentizada: formulário de medidas, telas protegidas e navegação sem recarregar a página.
- Grande ecossistema e documentação; o Vite deixa o ambiente de desenvolvimento e o build rápidos.
- JavaScript simples reduz a curva de aprendizado, consome facilmente a API REST e permite layout responsivo.

**Dependências extras:** nenhuma. Além das listadas acima (obrigatórias no escopo), só existem as ferramentas do template do Vite (`vite`, `@vitejs/plugin-react`, `eslint` e plugins). O e-mail do cabeçalho é lido do JWT com `atob` + `TextDecoder`, sem biblioteca.

## 2. Pré-requisitos e como executar

Pré-requisitos: **Node.js LTS** e **npm**. **O back-end precisa estar rodando em `localhost` (padrão `http://localhost:7080`) antes de abrir o front.**

```bash
npm install                 # 1. instalar dependências
cp .env.example .env        # 2. criar o .env (no Windows: copy .env.example .env)
# 3. subir o back-end (ASP.NET Core) em http://localhost:7080 e deixá-lo rodando
npm run dev                 # 4. abre em http://localhost:5173
```

| Script | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento na porta 5173 |
| `npm run build` | Build de produção em `dist/` |
| `npm run preview` | Serve o build em `http://localhost:5173` |
| `npm run lint` | ESLint |

> A porta 5173 é fixa (`strictPort`), inclusive no `preview`, porque é a única origem liberada no CORS do back-end. Se a porta estiver ocupada, o Vite falha em vez de trocar de porta.

## 3. Variáveis de ambiente

| Variável | Padrão | Descrição |
|---|---|---|
| `VITE_API_URL` | `http://localhost:7080` | URL base do back-end (sem `/api/v1`, que é acrescentado pelo cliente Axios) |

O `.env` real está no `.gitignore`; apenas o `.env.example` é versionado. Nenhum segredo é versionado.

## 4. Rotas e telas

| Rota | Acesso | Descrição | Requisitos |
|---|---|---|---|
| `/login` | pública | E-mail e senha; se já logado, redireciona para `/medidas` | RF02, RF05 |
| `/cadastro` | pública | Nome, e-mail, senha e confirmação; ao concluir, vai para `/login` com aviso | RF01, RF05 |
| `/medidas` | **protegida** | Botão "Cadastrar minhas medidas" e formulário, medidas salvas, código com "Copiar código" e exclusão com modal. O botão "Sair" fica no cabeçalho | RF03, RF04, RF05, RF06, RF07, RF08, RF09 |
| `/` | — | Redireciona para `/medidas` (logado) ou `/login` | — |
| `/loja-exemplo` | pública | Loja fictícia (Tela 6): o cliente informa o código no widget MedidaÚnica, a página consulta a API pública e recomenda o tamanho do produto | US10 |
| `*` | pública | Página "não encontrada" com link de volta | — |

## 5. Contrato da API consumido e tratamento de erros

Todas as rotas ficam sob `/api/v1`.

| Método e rota | Auth | Uso no front |
|---|---|---|
| `POST /auth/cadastro` | não | Tela de cadastro |
| `POST /auth/login` | não | Tela de login (guarda `token` e `expiraEm`) |
| `POST /auth/logout` | sim | Botão "Sair" |
| `GET /me/medidas` | sim | Ao abrir `/medidas` (404 = botão "Cadastrar minhas medidas" e formulário) |
| `POST /me/medidas` | sim | Salvar o formulário (201 traz `medidas` e `codigo`) |
| `DELETE /me/medidas` | sim | Confirmação do modal de exclusão |
| `GET /me/codigo` | sim | Exibir o código quando já existem medidas salvas |
| `GET /medidas/{codigo}` | não | Loja de exemplo (`/loja-exemplo`): 200 com as medidas; 400 (formato inválido) e 404 (código inexistente ou medidas excluídas) mostram a mensagem da API |

**Erros (ProblemDetails).** A função única `tratarErroApi` (`src/utils/erros.js`) converte o erro do Axios em `{ mensagem, errosPorCampo, status }`, usada por todas as telas:

- **400:** `errors` (por campo, chaves em camelCase) é mesclado aos erros do formulário e exibido junto ao campo; a chave especial `corpo` vira mensagem geral.
- **401, 404, 409:** usa `detail` como mensagem.
- **Erro de rede ou 5xx:** "Não foi possível falar com o servidor. Tente novamente."

## 6. Estrutura de pastas

```
src/
  api/          client.js (Axios + interceptors), auth.js, medidas.js
  auth/         AuthContext, AuthProvider, useAuth, ProtectedRoute, session.js, jwt.js
  components/   Alert, AuthLayout, Button, CodeCard, ComoMedir, Header, Input,
                Logo, MeasureCard, MedidasForm, Modal, WidgetTamanho (cada um com seu .css)
  pages/        Login, Cadastro, Medidas, LojaExemplo, NotFound
  hooks/        useCopiarParaAreaDeTransferencia, useTituloPagina
  utils/        validacao.js, numeros.js, data.js, erros.js, medidas.js, tamanhos.js
  styles/       tokens.css (variáveis), global.css
  App.jsx       rotas
  main.jsx
```

Componentes visuais não chamam a API: as chamadas ficam em `api/` e são feitas pelas páginas/formulário. O único Context é o da sessão.

## 7. Decisões técnicas

**Armazenamento do token.** `token` e `expiraEm` ficam no `localStorage` (chave `medidaunica.sessao`). 

**Tratamento de 401.** O interceptor de resposta do Axios, ao receber 401 em rota autenticada, limpa a sessão e o `ProtectedRoute` leva ao `/login` com "Sua sessão expirou. Faça login novamente.". As chamadas de login e cadastro são marcadas como públicas (`publica: true`) e ficam fora dessa regra: o 401 do login mostra "E-mail ou senha incorretos.". Logout chama `POST /auth/logout` e, independentemente do resultado, limpa a sessão e vai para `/login`.

**404 de `GET /me/medidas` é estado vazio.** 404 significa que o usuário ainda não cadastrou medidas; a tela mostra o aviso "Você ainda não cadastrou suas medidas" com o botão "Cadastrar minhas medidas", que abre o formulário, sem tratar o 404 como erro. Já um 404 em `GET /me/codigo` com medidas existentes é tratado como falha de carregamento.

**Vírgula decimal.** Os campos aceitam `74,5` ou `74.5`; o texto é validado e convertido para número antes do envio. Separador de milhar (`1.234,5`) não é aceito. Valores são exibidos no padrão pt-BR com 1 casa (`92,0`).

**409 ao salvar medidas.** Se a API responder que o usuário já possui medidas, a tela recarrega o estado do servidor (mostrando as medidas salvas) e exibe o aviso da API.

**Confirmação de senha** existe só no front (não é enviada à API). O e-mail do cadastro é repassado ao login para preencher o campo.

**Sem proxy do Vite.** O back-end já libera CORS para `http://localhost:5173`; usar proxy esconderia problemas de configuração que apareceriam em produção. O front fala direto com `VITE_API_URL`.

**Fonte.** Inter é carregada pelo Google Fonts (`index.html`); sem conexão, vale a fonte do sistema. A loja de exemplo usa também Playfair Display (só no logotipo "LOJA EXEMPLO"), com Georgia como reserva.

**Loja de exemplo (`/loja-exemplo`).** Simula a página de produto de uma loja parceira (Tela 6 do protótipo). É pública e não usa a sessão do consumidor: o widget chama `GET /api/v1/medidas/{codigo}` sem token, como faria uma loja real. O tamanho vem de uma tabela ilustrativa do "Vestido Midi Linho" (`src/utils/tamanhos.js`): compara busto, cintura e quadril com os limites de P, M, G e GG e vale o maior tamanho exigido por uma das três medidas. Medidas acima do GG não geram recomendação. O bloco escuro mostra a requisição e a resposta reais da API, inclusive os erros 400 e 404.

**E-mail no cabeçalho.** Lido da claim `email` do JWT (com fallback para a claim de e-mail do .NET). Sem verificação de assinatura: o dado é apenas para exibição.

## 8. Estratégia de branches

- `main`: base do projeto (apenas o commit inicial com `.gitignore`).
- `feature/fase-1`: todo o desenvolvimento da Fase 1, com commits pequenos por etapa (projeto Vite → estilos → API e sessão → componentes → login/cadastro → rotas protegidas → tela de medidas → README). O merge na `main` fica a cargo do autor após a revisão.

Fora do escopo desta fase: editar medidas, excluir conta, gerar novo código, recuperação de senha, tema escuro, internacionalização e testes automatizados. A loja de exemplo é só uma demonstração da integração de um e-commerce.