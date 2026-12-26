import { Link } from "react-router-dom";
import FotoGrupo from "../assets/carnaval-2026-fb-2.jpg";
import { HISTORIA } from "../content/grupo";
import { PALMARES } from "../content/carnaval";

export default function Grupo() {
  return (
    <>
      <section className="cabecalho">
        <div className="container grupo-topo">
          <div>
            <h1 className="titulo-pagina">O Grupo</h1>
            <p className="papel">
              Fundados em 2007 em Salreu, e a desfilar no Carnaval de Estarreja desde 2008.
            </p>
          </div>
          <figure className="cartaz grupo-foto">
            <span className="fita" />
            <img src={FotoGrupo} alt="O grupo d'Os Viscondes reunido à noite em frente a uma capela" width="590" height="443" />
            <figcaption>Os Viscondes em 2026</figcaption>
          </figure>
        </div>
      </section>

      <section className="bloco palmares-bloco">
        <div className="container palmares">
          <div className="palmares-item">
            <strong>{PALMARES.corso}</strong>
            <span>vitórias no Corso</span>
          </div>
          <div className="palmares-item">
            <strong>{PALMARES.marcha}</strong>
            <span>vitórias nas Marchas Luminosas</span>
          </div>
          <div className="palmares-item">
            <strong>{PALMARES.publico}</strong>
            <span>Prémios do Público</span>
          </div>
        </div>
      </section>

      <section className="bloco">
        <div className="container historia">
          {HISTORIA.map((h) => (
            <article key={h.titulo} className="historia-parte">
              <h2>{h.titulo}</h2>
              <div>
                {h.paragrafos.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </article>
          ))}
          <p className="historia-fim">
            <Link className="btn btn-lg" to="/carnaval">
              Ver todos os Carnavais
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
