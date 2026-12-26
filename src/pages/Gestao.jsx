import { Link } from "react-router-dom";

// /gestao — entrada única para a organização (não aparece no menu).
// Cada área pede o login da organização.
export default function Gestao() {
  return (
    <section className="container section gestao-hub">
      <h1 className="titulo-pagina">Área da organização</h1>
      <p className="papel">Só para Os Viscondes. As duas áreas usam o mesmo login.</p>
      <div className="coco-choices">
        <Link to="/gestao/envios" className="coco-choice" style={{ "--c": "var(--laranja)" }}>
          <span className="coco-title">Fotos e mensagens</span>
          <span className="coco-sub">Aprovar as fotos enviadas pelo público e ler as mensagens do site</span>
        </Link>
        <Link to="/cocoloto/gestao" className="coco-choice" style={{ "--c": "var(--papel)" }}>
          <span className="coco-title">Sorteio do Cocoloto</span>
          <span className="coco-sub">Rifas, grelha do campo e vencedores</span>
        </Link>
      </div>
    </section>
  );
}
