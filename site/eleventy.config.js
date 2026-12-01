// Configuração do Eleventy para docs.delbicos.com.br.
// Regras do projeto: AGENTS.md e .agents/rules/ na raiz do repositório.

export default function (eleventyConfig) {
  // CSS, imagens e fontes vão para o site como estão.
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  // Data em português, para o rodapé e a data de atualização das páginas.
  eleventyConfig.addFilter("dataBR", (date) =>
    new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" }).format(date),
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
