// Configuração do Eleventy para docs.delbicos.com.br.
// Regras do projeto: AGENTS.md e .agents/rules/ na raiz do repositório.

import { readFileSync } from "node:fs";

/** Títulos e ordem das seções de cada guia (também usados no menu). */
const guias = JSON.parse(readFileSync(new URL("./src/_data/guias.json", import.meta.url)));

/** Guias com menu próprio, na ordem em que aparecem no menu lateral. */
const GUIAS = ["cliente", "profissional", "conta"];

/** Páginas de um guia (pela pasta), em ordem: índice, seção e depois `order`. */
function paginasDoGuia(collectionApi, guia) {
  const secoes = Object.keys(guias[guia]?.secoes ?? {});
  const posicao = (pagina) =>
    pagina.url === `/${guia}/` ? -1 : secoes.indexOf(pagina.data.section);
  return collectionApi
    .getFilteredByGlob(`src/${guia}/*.md`)
    .sort((a, b) => posicao(a) - posicao(b) || (a.data.order ?? 0) - (b.data.order ?? 0));
}

/** Tira tags, entidades e espaços repetidos: o texto puro de uma página. */
function textoPuro(html) {
  return String(html ?? "")
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export default function (eleventyConfig) {
  // CSS, imagens e fontes vão para o site como estão.
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  // Data em português, para o rodapé e a data de atualização das páginas.
  eleventyConfig.addFilter("dataBR", (date) =>
    new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" }).format(
      date instanceof Date ? date : new Date(date),
    ),
  );

  // Pasta (guia) de uma URL: "/cliente/agendar-servico/" -> "cliente".
  eleventyConfig.addFilter("guiaDaUrl", (url) => {
    const pasta = String(url ?? "").split("/")[1];
    return GUIAS.includes(pasta) ? pasta : null;
  });

  // Páginas de um guia agrupadas por seção, na ordem do menu.
  eleventyConfig.addFilter("porSecao", (paginas, secoes) => {
    const grupos = [];
    for (const pagina of paginas ?? []) {
      if (pagina.url.endsWith(`/${pagina.url.split("/")[1]}/`)) continue; // índice do guia
      const id = pagina.data.section;
      let grupo = grupos.find((g) => g.id === id);
      if (!grupo) {
        grupo = { id, titulo: secoes?.[id] ?? id, paginas: [] };
        grupos.push(grupo);
      }
      grupo.paginas.push(pagina);
    }
    return grupos;
  });

  // Página anterior e seguinte dentro do mesmo guia.
  eleventyConfig.addFilter("vizinha", (paginas, url, passo) => {
    const lista = paginas ?? [];
    const i = lista.findIndex((p) => p.url === url);
    return i === -1 ? null : (lista[i + passo] ?? null);
  });

  eleventyConfig.addFilter("textoPuro", textoPuro);

  for (const guia of GUIAS) {
    eleventyConfig.addCollection(guia, (api) => paginasDoGuia(api, guia));
  }

  // Todas as páginas de conteúdo, para o índice do chatbot.
  eleventyConfig.addCollection("conteudo", (api) =>
    GUIAS.flatMap((guia) => paginasDoGuia(api, guia)),
  );

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
