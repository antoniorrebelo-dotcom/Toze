// Miniaturas (480 px) das fotos das galerias, para as grelhas gastarem menos dados.
// Para cada foto em src/assets há uma cópia pequena com o mesmo nome em src/assets/mini.
// Regenerar depois de juntar fotos novas: npm run miniaturas
const grandes = import.meta.glob("./assets/*.jpg", { eager: true, import: "default" });
const pequenas = import.meta.glob("./assets/mini/*.jpg", { eager: true, import: "default" });

const PORURL = {};
for (const [caminho, url] of Object.entries(grandes)) {
  const mini = pequenas[caminho.replace("./assets/", "./assets/mini/")];
  if (mini) PORURL[url] = mini;
}

// Devolve a miniatura de uma foto (ou a própria foto, se não houver miniatura).
export const miniatura = (src) => PORURL[src] || src;
