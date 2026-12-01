---
layout: base.njk
title: Documentação do DelBicos
description: Guias de uso do DelBicos para quem contrata e para quem oferece serviços.
audience: todos
section: inicio
order: 0
keywords: [ajuda, como usar, manual, documentação, tutorial, passo a passo]
updated: 2026-11-30
---

# Documentação do DelBicos

O DelBicos liga clientes a profissionais da mesma vizinhança: eletricistas, diaristas, manicures, pintores e muitos outros. Esta documentação explica, passo a passo, como usar o DelBicos no site e no aplicativo.

Escolha o guia que combina com você:

<ul class="indice">
  {% for id, guia in guias %}
  <li><a href="/{{ id }}/">{{ guia.titulo }}</a><span class="resumo">{{ guia.resumo }}</span></li>
  {% endfor %}
</ul>

## Por onde começar

- Nunca usou o DelBicos? Comece por [como criar sua conta](/conta/criar-conta/) e depois veja [como agendar um serviço](/cliente/agendar-servico/).
- Quer oferecer seus serviços? Veja [como se tornar profissional](/conta/tornar-se-profissional/). Você usa a mesma conta para contratar e para atender.
- Já é profissional e quer contratar alguém? Veja [como trocar entre a área de cliente e a de profissional](/conta/trocar-de-area/).

<div class="admonition nota">
<p class="admonition-title">Nota</p>
<p>No DelBicos, o profissional também é chamado de <strong>colaborador</strong>. A área dele no app se chama <strong>Painel do colaborador</strong>.</p>
</div>

## Não encontrou o que procurava?

Na [Central de Ajuda do DelBicos]({{ site.app }}/help) você encontra as perguntas frequentes e pode conversar com o assistente virtual. Ele conhece esta documentação e responde com o link da página certa.
