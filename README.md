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
  <a href="#-documentação">Documentação</a> |
  <a href="#-entregas-por-semestre">Entregas por semestre</a> |
  <a href="#️-tecnologies">Tecnologias</a> |
  <a href="#-team">Time</a> |
  <a href="https://github.com/DelBicos/frontend">App</a> |
  <a href="https://github.com/DelBicos/backend">API</a>
</p>

# 💻 About

DelBicos (Delivery de Bicos) conecta clientes e trabalhadores informais da mesma vizinhança. O produto em execução é um aplicativo Expo (React Native) para Android, iOS e web, com uma API em Node. A versão web está em [azure.delbicos.com.br](https://azure.delbicos.com.br).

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
| App | [DelBicos/frontend](https://github.com/DelBicos/frontend) | Expo 54, React Native 0.81, React 19 e TypeScript, para Android, iOS e web. Telas em `public` e `private` (cliente, profissional, admin, chat, chatbot e chamados). Só as stores Zustand chamam a API. |
| API | [DelBicos/backend](https://github.com/DelBicos/backend) | Express e TypeScript. Rotas entregam o pedido ao controller. Regra de negócio e integração externa ficam em `services`. PostgreSQL (Sequelize) guarda o negócio. MongoDB (Mongoose) guarda o chat e o log de login. Documentação OpenAPI em `/docs`. |
| NLP | pasta `nlp-service` da API | Serviço Python (FastAPI) com classificação de intenção (TF-IDF + SVM) e busca semântica. Não é um modelo generativo. |
| Tempo real | API + app | Socket.io no mesmo servidor HTTP da API: chat entre cliente e profissional, status do agendamento e rastreamento de localização. |

Em volta: pagamentos no Stripe, arquivos no Azure Blob Storage, transcrição de voz no Azure Speech e cron de agendamento na própria API.

**Hospedagem no Azure.** A API (e o `nlp-service`) roda em Azure App Service. O site é gerado com `expo export` e publicado como site estático em uma Storage Account do Azure, em [azure.delbicos.com.br](https://azure.delbicos.com.br). O chat usa o Cosmos DB com API para MongoDB, o PostgreSQL fica no Azure Database for PostgreSQL e os segredos ficam no Key Vault. O deploy é feito pelo GitHub Actions.

O app não é fronteira de segurança: a API repete a validação e protege a regra de negócio. O detalhe das camadas está em `docs/architecture.md` de cada repositório de código.

## 📄 Documentação

Os arquivos deste repositório, por semestre:

| Semestre | Arquivos |
| :---: | --- |
| 1 | [Entrega](semester1/DOC_DELBICOS_I.pdf) |
| 2 | [Entrega](semester2/DOC_DELBICOS_II.pdf) · [Apresentação](semester2/APRESENTACAO_II.pdf) |
| 3 | [Gestão ágil](semester3/DOC_DELBICOS_III_GA.pdf) · [IHC](semester3/DOC_DELBICOS_III_IHC.pdf) · [Avaliação heurística](semester3/DOC_DELBICOS_III_IHC2.pdf) · [Técnicas de programação](semester3/DOC_DELBICOS_III_TPII.pdf) |
| 4 | [Projeto](semester4/DOC_DELBICOS_IV.pdf) · [UX](semester4/DOC_DELBICOS_IV_UX.pdf) · [Apresentação](semester4/APRESENTACAO_IV.pdf) |
| 5 | [Apresentação](semester5/APRESENTACAO_V.pdf) |
| 6 | [Técnica](semester6/DOC_DELBICOS_VI_TECNICA.pdf) · [Desenvolvimento](semester6/DOC_DELBICOS_VI_DESENVOLVIMENTO.pdf) · [Usuário](semester6/DOC_DELBICOS_VI_USUARIO.pdf) · [Projeto](semester6/DOC_DELBICOS_VI_PROJETO.pdf) · [Plano de testes](semester6/DOC_DELBICOS_VI_QA2.pdf) · [UML e casos de teste do check-in](semester6/DOC_DELBICOS_VI_QA.pdf) · [Testes unitários do agendamento](semester6/DOC_DELBICOS_VI_QA3.pdf) · [Gestão de testes no Xray](semester6/DOC_DELBICOS_VI_QA4.pdf) · [Valores limites e classes de equivalência](semester6/DOC_DELBICOS_VI_QA5.pdf) · [Caixa preta da API](semester6/DOC_DELBICOS_VI_QA6.pdf) · [Computação em nuvem](semester6/DOC_DELBICOS_VI_CNII.pdf) · [Apresentação 1](semester6/APRESENTACAO_VI_1.pdf) · [Apresentação 2](semester6/APRESENTACAO_VI_2.pdf) |

Os requisitos também estão em [RF_RNF.pdf](RF_RNF.pdf).

```
Delbicos-Docs
├── semester1               # Projeto Interdisciplinar I
├── semester2               # Projeto Interdisciplinar II
├── semester3               # Projeto Interdisciplinar III
├── semester4               # Projeto Interdisciplinar IV
├── semester5               # Projeto Interdisciplinar V
├── semester6               # Projeto Interdisciplinar VI (versão final)
├── assets                  # Logo e imagens do README
├── RF_RNF.pdf              # Requisitos funcionais e não funcionais
└── README.md
```

<br>

## 🏁 Entregas por semestre

| Semestre | Período | Entregas |
| :---: | :---: | --- |
| 1 | 02/2024 a 07/2024 | Site estático (HTML, CSS, Bootstrap e JavaScript). Levantamento de requisitos, casos de uso, modelo relacional, protótipo no Figma, logomarca, vídeo pitch e modelo de negócio (BMC). |
| 2 | 08/2024 a 12/2024 | Site em Angular. Descrição dos casos de uso, modelo de dados, diagramas de classe, atividades e sequência, telas de cliente, profissional e administrador, estratégia de testes e scripts SQL. |
| 3 | 02/2025 a 07/2025 | Migração para React, preparada para o React Native, com API Node. Login, cadastro e feed, painel do parceiro e preferências de acessibilidade. Gestão ágil (backlogs, user stories e sprints) e IHC (personas, card sorting, paleta e protótipo de alta fidelidade). |
| 4 | 08/2025 a 12/2025 | Área do cliente, agendamento com calendário, pagamentos, avaliações e comentários, e-mails automáticos, upload de arquivos, geolocalização e mapas, notificações em tempo real e relatório em PDF. Mapa de jornada, mapa de calor, temas claro, escuro e de alto contraste, VLibras e pesquisa de satisfação. |
| 5 | 02/2026 a 07/2026 | App em React Native (Expo) com área do cliente, área do parceiro e agendamento. Infraestrutura na AWS: banco relacional no RDS, avatares no S3, log de login em MongoDB, CloudWatch, pipelines no GitHub Actions e Docker Hub. |
| 6 | 08/2026 a 12/2026 | Chatbot com PLN e comando de voz, busca semântica de serviços, chat entre cliente e profissional, rastreamento em tempo real, check-in e check-out com código e central de chamados. Migração da AWS para o Azure, testes automatizados com cobertura mínima de 80% no CI e gestão de testes no Xray. |

## 🛠️ Tecnologies

App: Expo 54, React Native, React 19, TypeScript, Zustand, React Navigation e react-hook-form. API: Node, Express, Sequelize, PostgreSQL, MongoDB (Mongoose) e Socket.io. NLP: Python, FastAPI, scikit-learn e sentence-transformers. Em volta: Stripe, Azure (App Service, Blob Storage, Cosmos DB e Key Vault), Docker, GitHub Actions e Jest.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white) ![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white) ![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![Zustand](https://img.shields.io/badge/Zustand-443E38?style=for-the-badge) ![Node](https://img.shields.io/badge/Node%20js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express%20js-000000?style=for-the-badge&logo=express&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white) ![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socketdotio&logoColor=white) ![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white) ![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white) ![Azure](https://img.shields.io/badge/Azure-0078D4?style=for-the-badge&logo=microsoftazure&logoColor=white) ![Jest](https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white) ![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

<br>

## 👥 Team

|                        Nome                        | Função                                 |
| :------------------------------------------------: | -------------------------------------- |
|  [Fernando Chibli](https://github.com/fershibli)   | _CTO e Desenvolvedor FullStack_        |
| [Douglas Wenzel](https://github.com/douglaswenzel) | _Scrum Master e Desenvolvedor FullStack_ |
|   [Isabel Maito](https://github.com/isabelmaito)   | _Designer e Desenvolvedora FullStack_  |
