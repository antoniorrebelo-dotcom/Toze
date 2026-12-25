// Título do separador do navegador para cada página (ex.: "Carnaval 2017 · Os Viscondes").
const TITULOS = {
  "/": "Os Viscondes de Salreu",
  "/grupo": "O Grupo",
  "/carnaval": "Carnaval",
  "/eventos": "Eventos",
  "/cocoloto": "Cocoloto",
  "/cocoloto/regras": "Cocoloto",
  "/cocoloto/gestao": "Sorteio do Cocoloto",
  "/contactos": "Contactos",
  "/gestao": "Área da organização",
  "/gestao/envios": "Fotos e mensagens",
};

export function tituloDaPagina(pathname) {
  const g = pathname.match(/^\/galeria\/carnaval\/(\d{4})$/);
  if (g) return `Carnaval ${g[1]} · Os Viscondes`;
  if (pathname.startsWith("/galeria/evento/")) return "Galeria · Os Viscondes";
  const t = TITULOS[pathname];
  if (!t) return "Página não encontrada · Os Viscondes";
  return pathname === "/" ? t : `${t} · Os Viscondes`;
}
