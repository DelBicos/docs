---
layout: base.njk
title: Uso de inteligência artificial nesta documentação
description: Como a equipe usou um modelo de linguagem para criar este site e quais pedidos foram feitos a ele.
audience: todos
section: sobre
order: 900
keywords: [inteligência artificial, IA, LLM, Claude, transparência, como foi feito]
eleventyExcludeFromCollections: true
# Página sobre como a documentação foi feita: nunca entra no índice do chatbot.
chatbot: false
---

# Uso de inteligência artificial nesta documentação

Este site foi construído pela equipe do DelBicos com o apoio de um modelo de linguagem: o **Claude Opus 5.5**, da Anthropic, usado como assistente de programação. A equipe definiu o que fazer, revisou cada mudança em pull requests no GitHub e decidiu o que entrava no site. O modelo escreveu código, regras e textos a partir dos pedidos abaixo.

## Como o modelo foi usado

- **Planejamento e regras:** o modelo propôs a ferramenta e escreveu as regras do projeto, que a equipe revisou e ajustou.
- **Código e infraestrutura:** o modelo montou o site, o processo de publicação e a configuração de domínio. Os acessos às contas de nuvem foram feitos pela equipe, e nenhuma senha ou chave passou pelo modelo.
- **Conteúdo dos guias:** o modelo escreveu os passos a partir das telas e das regras do código do aplicativo e da API. A equipe conferiu os textos antes da publicação.
- **Revisão humana:** tudo entrou por pull request, com revisão de uma pessoa da equipe antes do merge.

<div class="admonition aviso">
<p class="admonition-title">Atenção</p>
<p>Um modelo de linguagem pode errar. Se um passo desta documentação não bater com o que você vê no DelBicos, avise pela <a href="{{ site.app }}/help">Central de Ajuda</a>.</p>
</div>

## Pedidos feitos ao modelo

Os pedidos abaixo resumem, em ordem, o que foi pedido ao modelo. Eles foram reescritos de forma direta para facilitar a leitura; os pedidos originais eram conversas mais longas, com idas e vindas.

### 1. Escolha da ferramenta e regras do projeto

> Escolha uma ferramenta leve e rápida para gerar um site de documentação estático, sem JavaScript no navegador, que a equipe consiga manter com o mesmo Node.js usado no app e na API. Não escreva conteúdo ainda. Escreva as regras do projeto: o objetivo do site, a estrutura de pastas, as boas práticas de código e de texto, um guia para clientes, um guia para profissionais e páginas comuns sobre a conta, inclusive como virar profissional e como trocar de área. O visual deve seguir a linha das documentações clássicas do Python 2.7 e do Beautiful Soup 4. O conteúdo também vai alimentar o assistente virtual do DelBicos.

### 2. Estrutura inicial do site

> Monte a estrutura inicial do site com o Eleventy em uma pasta própria do repositório de documentação, sem mexer nos arquivos das entregas dos semestres. Crie o layout base, a folha de estilos com as cores do DelBicos em variáveis, o tema claro e o escuro, a página inicial e a página de erro 404.

### 3. Publicação e domínio

> Publique o site no Azure como site estático, no endereço docs.delbicos.com.br. Crie o processo de integração contínua no GitHub: cada pull request gera o site como verificação, e cada merge na branch principal publica a nova versão. Configure o domínio na Cloudflare e explique quais segredos a equipe precisa cadastrar, sem que eles passem pelo modelo.

### 4. Visual clássico

> Aplique o tema clássico de documentação com as cores do DelBicos: barra de navegação no topo e no fim da página com a trilha e os links de página anterior e próxima, menu lateral com o guia atual agrupado por seção, texto de leitura em fonte serifada e rodapé com a data em que os passos foram conferidos. Use a fonte da marca hospedada no próprio site, respeitando a licença dela, e adapte o layout para telas pequenas.

### 5. Guias de uso

> Escreva os guias de uso a partir das telas e das regras do código do aplicativo e da API, uma tarefa por página: as páginas comuns sobre a conta, o guia do cliente e o guia do profissional. Use linguagem simples, em segunda pessoa, com os nomes dos botões exatamente como aparecem no app. Descreva só o que já existe no app e marque a data em que cada passo foi conferido.

### 6. Índice para o assistente virtual

> Gere, a cada publicação, um índice em JSON com todas as páginas dos guias: título, descrição, público, seção, palavras-chave, data de atualização e o texto da página. O assistente virtual do DelBicos vai usar esse índice para responder dúvidas de uso com o link da página certa. Atualize as regras do projeto para descrever esse contrato.

### 7. Esta página

> Crie uma página que declare o uso de inteligência artificial na criação desta documentação: qual modelo foi usado, como a equipe revisou o trabalho e quais pedidos foram feitos, reescritos de forma clara para leitura dos professores, sem informações sensíveis.
