// Índice das páginas para o chatbot do DelBicos: /chatbot/index.json.
// Contrato em .agents/rules/03-chatbot.md. Gerado a partir das páginas,
// nunca escrito à mão: mudar um campo aqui exige mudar o chatbot junto.

export const data = {
  permalink: "/chatbot/index.json",
  eleventyExcludeFromCollections: true,
};

export function render({ collections, site }) {
  // `chatbot: false` no front matter tira a página do índice mesmo que ela
  // entre numa coleção de conteúdo no futuro (ex.: /uso-de-ia/).
  const paginas = collections.conteudo
    .filter((pagina) => pagina.data.chatbot !== false)
    .map((pagina) => ({
    url: new URL(pagina.url, site.url).href,
    title: pagina.data.title,
    description: pagina.data.description,
    audience: pagina.data.audience,
    section: pagina.data.section,
    keywords: pagina.data.keywords ?? [],
    updated: pagina.data.updated,
    text: this.textoPuro(pagina.content),
  }));

  return JSON.stringify({ version: 1, site: site.url, pages: paginas });
}
