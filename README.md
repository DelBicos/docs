<p align="center">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/DelBicos_git.png">
      <source media="(prefers-color-scheme: light)" srcset="assets/DelBicos_LogoH.png">
      <img alt="Shows a black logo in light color mode and a white one in dark color mode." src="assets/DelBicos_git.png">
    </picture>
</p>

<p align="center">
  <a href="#-about">About</a> |
  <a href="#️-arquitetura">Arquitetura</a> |
  <a href="#-ambientes-e-infraestrutura">Ambientes</a> |
  <a href="#-site-de-documentação">Site de documentação</a> |
  <a href="#-novidades-de-28-a-3011">Novidades</a> |
  <a href="#-documentação">Entregas</a> |
  <a href="#️-tecnologies">Tecnologias</a> |
  <a href="#-team">Time</a> |
  <a href="https://github.com/DelBicos/frontend">App</a> |
  <a href="https://github.com/DelBicos/backend">API</a> |
  <a href="https://docs.delbicos.com.br">Guia de uso</a>
</p>

# 💻 About

DelBicos (Delivery de Bicos) conecta clientes e trabalhadores informais da mesma vizinhança. O produto em execução é um aplicativo Expo (React Native) para Android, iOS e web, com uma API em Node.

Profissionais informais, de diversas vertentes, têm muita dificuldade para adquirir clientes na sua região de atuação, muitas vezes tendo que se deslocar por longas distâncias para chegar aos seus clientes, quando não o inverso. Enquanto que na outra ponta, clientes que se mudaram há pouco tempo para a região encontram muita dificuldade e insegurança ao procurar por profissionais confiáveis para realizar tarefas em suas residências.

Ao solucionar esse problema, notaria-se também os seguintes benefícios para a sociedade:

- A diminuição do translado entre cliente e profissional, que causaria a redução da emissão de gases do efeito estufa nesta atividade;
- O aumento de demanda para profissionais de diversas comunidades, contribuindo com a redução da desigualdade social;
- A integração de indivíduos no ciclo de consumo de serviços locais, levando à melhora na qualidade de vida;
- O acompanhamento das atividades e avaliações, levando a melhor confiabilidade e segurança.

> Os dois grupos destacados no problema descrito, compõem o público-alvo deste projeto.

> > 📌 **Status:** $\color{Apricot}{Em\ desenvolvimento}$

## 🏗️ Arquitetura

Dois repositórios de código e este, de documentação.

| Parte | Repositório | O que é |
| --- | --- | --- |
| App | [DelBicos/frontend](https://github.com/DelBicos/frontend) | Expo 54, React Native e TypeScript. Telas em `public` e `private` (cliente, profissional, admin e chat). Só as stores Zustand chamam a API. |
| API | [DelBicos/backend](https://github.com/DelBicos/backend) | Express e TypeScript. Rotas entregam o pedido ao controller. Regra de negócio e integração externa ficam em `services`. Postgres (Sequelize) guarda o negócio. MongoDB guarda chat e log de login. |
| NLP | pasta `nlp-service` da API | Classificador em Python (TF-IDF + SVM) e busca semântica. Não é um modelo generativo. |
| Tempo real | API + app | Socket.io no mesmo servidor HTTP da API. Pagamentos no Stripe. Arquivos no Azure Blob Storage. |

O app não é fronteira de segurança: a API repete a validação e protege a regra de negócio. O detalhe das camadas está em `docs/architecture.md` de cada repositório de código.

## 🌐 Ambientes e infraestrutura

![A Cloudflare recebe os endereços de delbicos.com.br. O site principal passa por um Worker que serve a produção do Azure e cai para a Vercel com a Render se o Azure falhar. A homologação (branch stag) e a documentação ficam no Azure. Um novo ambiente entra como mais um destino do Worker ou um novo subdomínio.](infra/ambientes.svg)

**O papel da Cloudflare.** Todo o DNS de `delbicos.com.br` fica na Cloudflare, e ela atende cada visitante antes do Azure ou da Vercel. Ela entrega o HTTPS, bloqueia robôs conhecidos e guarda em cache os arquivos estáticos (JavaScript, CSS, imagens e fontes) por uma hora. As páginas nunca ficam em cache, para um deploy aparecer na hora.

**Failover do site principal.** Quem abre `delbicos.com.br` fala com um Worker da Cloudflare, um programa pequeno que roda na rede dela. O Worker tenta o primeiro destino da fila (o site do Azure). Se ele não responder em 8 segundos ou devolver erro de servidor, o Worker serve a cópia da Vercel. A barra do navegador continua mostrando `delbicos.com.br`. Cada destino chama a própria API: o Azure chama o App Service, e a Vercel chama a Render.

**Ambientes.**

| Ambiente | Publicado a partir de | Endereço | Para quê |
| --- | --- | --- | --- |
| Produção | `main` do frontend e do backend | `delbicos.com.br` (e `azure.` e `vercel.` para acessar cada destino direto) | O que os usuários usam |
| Homologação | `stag` do frontend e do backend | `stag.delbicos.com.br` | Conferir uma mudança antes de ir para a produção. Tem API e banco Postgres próprios |
| Documentação | `main` deste repositório | `docs.delbicos.com.br` | O guia de uso, que também alimenta o chatbot |

O caminho de uma mudança é sempre o mesmo: PR para a `stag`, conferência em `stag.delbicos.com.br` e, depois, uma PR de release da `stag` para a `main`, que publica a produção. Os deploys rodam no GitHub Actions, um por vez em cada branch. A Vercel e a Render acompanham a `main` pela integração delas com o GitHub.

**Como expandir.** Um ambiente novo não muda o desenho:

- **Mais um destino para o site principal** (outra conta do Azure, outra região ou outro provedor): basta publicar o site lá e colocá-lo na fila de destinos do Worker. A ordem da fila define a prioridade.
- **Um ambiente separado** (por exemplo, uma demonstração ou um teste de carga): um subdomínio novo na Cloudflare, apontando para o novo destino, e um par de segredos com o sufixo do ambiente nos workflows, como já acontece com o `_STAG`.
- **Uma API com failover:** o próximo passo planejado é colocar a API atrás da Cloudflare (`api.delbicos.com.br`), com cache das rotas públicas e limite de requisições por IP.

Para o app e a API, um endereço novo de site também precisa entrar na lista de origens permitidas (CORS) da API.

**Infraestrutura como código.** Os recursos do Azure estão descritos em arquivos Bicep, cada um na pasta `infra/` do repositório dono do recurso. O Bicep é a linguagem do Azure para declarar recursos: o arquivo diz como cada um deve ficar, e o Azure cria ou ajusta o que estiver diferente. Os arquivos foram escritos a partir da configuração real do resource group `rg-delbicos`.

| Repositório | Arquivo | O que descreve |
| --- | --- | --- |
| [backend](https://github.com/DelBicos/backend/tree/stag/infra) | `infra/main.bicep` | Plano e App Services da API (produção e homologação), PostgreSQL, Cosmos DB e Speech |
| [frontend](https://github.com/DelBicos/frontend/tree/stag/infra) | `infra/main.bicep` | Storages do site de produção e de homologação |
| docs (este) | [`infra/main.bicep`](infra/main.bicep) | Storage do `docs.delbicos.com.br` |

Antes de aplicar, `az deployment group what-if -g rg-delbicos -f infra/main.bicep` mostra o que mudaria, sem mexer em nada. Ficam fora do Bicep os segredos, o "site estático" das storages (ligado pelo `enable-static-website.sh` de cada repositório), os arquivos publicados pelos workflows e o DNS, que fica na Cloudflare.

<br>

## 📘 Site de documentação

[docs.delbicos.com.br](https://docs.delbicos.com.br) ensina a usar o DelBicos, uma tarefa por página, no estilo das documentações clássicas (Python 2.7, Beautiful Soup 4) com as cores e a fonte do DelBicos. O código fica em `site/` e as regras do projeto em `AGENTS.md` e `.agents/rules/`.

- **Guia do cliente** (`site/src/cliente/`): encontrar, agendar, pagar, acompanhar, reagendar, cancelar, avaliar e pedir suporte.
- **Guia do profissional** (`site/src/profissional/`): painel, serviços, horários, área de atendimento, pedidos, deslocamento, check-in e check-out, ganhos e avaliações.
- **Sua conta** (`site/src/conta/`): criar conta, entrar, segurança, verificação, virar profissional, trocar de área e usar o assistente.
- **Índice para o chatbot:** o build publica `/chatbot/index.json` com o título, a descrição, o público, as palavras-chave e o texto de cada página. A API do DelBicos lê esse índice e responde dúvidas de uso com o link da página certa.

Para rodar e conferir localmente:

```bash
cd site
npm ci
npm start        # servidor local com recarga
npm run build    # gera site/_site, sem erros nem avisos
```

Uma PR para a `main` que mexe em `site/` só gera o site, como verificação. O merge na `main` publica no Azure.

<br>

## 🆕 Novidades de 28 a 30/11

- **Site de documentação no ar:** estrutura, regras e deploy no Azure do `docs.delbicos.com.br`.
- **Guias completos:** 37 páginas para clientes, profissionais e a conta, escritas a partir das telas do app.
- **Visual clássico:** barra azul com trilha e anterior/próxima, menu lateral por seção e a fonte Afacad nos títulos.
- **Base do chatbot:** o índice `/chatbot/index.json`, lido pela API para responder dúvidas de uso.
- **Ambientes:** o diagrama da Cloudflare, da produção, da homologação e de como expandir, nesta página.

<br>

## 📄 Documentação

Este repositório também abriga o [site de documentação](#-site-de-documentação) do DelBicos, publicado em [docs.delbicos.com.br](https://docs.delbicos.com.br).

Os arquivos deste repositório, por semestre:

| Semestre | Arquivos |
| :---: | --- |
| 1 | [Entrega](semester1/DOC_DELBICOS_I.pdf) |
| 2 | [Entrega](semester2/DOC_DELBICOS_II.pdf) · [Apresentação](semester2/APRESENTACAO_II.pdf) |
| 3 | [Gestão ágil](semester3/DOC_DELBICOS_III_GA.pdf) · [IHC](semester3/DOC_DELBICOS_III_IHC.pdf) · [Avaliação heurística](semester3/DOC_DELBICOS_III_IHC2.pdf) · [Técnicas de programação](semester3/DOC_DELBICOS_III_TPII.pdf) |
| 4 | [Projeto](semester4/DOC_DELBICOS_IV.pdf) · [UX](semester4/DOC_DELBICOS_IV_UX.pdf) · [Apresentação](semester4/APRESENTACAO_IV.pdf) |
| 5 | [Apresentação](semester5/APRESENTACAO_V.pdf) |
| 6 | [Técnica](semester6/DOC_DELBICOS_VI_TECNICA.pdf) · [Desenvolvimento](semester6/DOC_DELBICOS_VI_DESENVOLVIMENTO.pdf) · [Relatório das sprints](semester6/DOC_DELBICOS_VI_RELATORIO_SPRINTS.pdf) · [Usuário](semester6/DOC_DELBICOS_VI_USUARIO.pdf) · [Projeto](semester6/DOC_DELBICOS_VI_PROJETO.pdf) · [Plano de testes](semester6/DOC_DELBICOS_VI_QA2.pdf) · [UML e casos de teste do check-in](semester6/DOC_DELBICOS_VI_QA.pdf) · [Testes unitários do agendamento](semester6/DOC_DELBICOS_VI_QA3.pdf) · [Gestão de testes no Xray](semester6/DOC_DELBICOS_VI_QA4.pdf) · [Valores limites e classes de equivalência](semester6/DOC_DELBICOS_VI_QA5.pdf) · [Caixa preta da API](semester6/DOC_DELBICOS_VI_QA6.pdf) · [Computação em nuvem](semester6/DOC_DELBICOS_VI_CNII.pdf) · [Apresentação 1](semester6/APRESENTACAO_VI_1.pdf) · [Apresentação 2](semester6/APRESENTACAO_VI_2.pdf) |

Os requisitos também estão em [RF_RNF.pdf](RF_RNF.pdf).

```
Delbicos-Docs
├── semester1 … semester6   # entregas das disciplinas
├── assets                  # logo e imagens de sprint
├── site                    # site docs.delbicos.com.br (Eleventy)
├── infra                   # diagrama dos ambientes e Bicep da storage da documentação
├── RF_RNF.pdf
└── README.md
```

<br>

## 🛠️ Tecnologies

App: Expo, React Native, TypeScript e Zustand. API: Node, Express, Sequelize, PostgreSQL e MongoDB. Em volta: Stripe, Socket.io, Azure Blob Storage, Docker e o serviço de NLP em Python.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white) ![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white) ![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![Node](https://img.shields.io/badge/Node%20js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express%20js-000000?style=for-the-badge&logo=express&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white) ![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

<br>

## 👥 Team

|                        Nome                        | Função                                 |
| :------------------------------------------------: | -------------------------------------- |
|  [Fernando Chibli](https://github.com/fershibli)   | _CTO e Desenvolvedor FullStack_        |
| [Douglas Wenzel](https://github.com/douglaswenzel) | _Scrum Master e Desenvolvedor FullStack_ |
|   [Isabel Maito](https://github.com/isabelmaito)   | _Designer e Desenvolvedora FullStack_  |
