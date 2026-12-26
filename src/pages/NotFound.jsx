import { Link } from "react-router-dom";
import Logo from "../assets/logo-viscondes.webp";

export default function NotFound() {
  return (
    <section className="container section nao-encontrada">
      <div>
        <h1 className="titulo-pagina">Página não encontrada</h1>
        <p className="papel">O Visconde procurou por todo o lado e não encontrou esta página. Talvez esteja numa destas:</p>
        <p className="nao-encontrada-links">
          <Link className="btn btn-lg" to="/">
            Início
          </Link>
          <Link className="btn btn-ghost" to="/carnaval">
            Carnaval
          </Link>
          <Link className="btn btn-ghost" to="/eventos">
            Eventos
          </Link>
          <Link className="btn btn-ghost" to="/contactos">
            Contactos
          </Link>
        </p>
      </div>
      <div className="cartaz nao-encontrada-cartaz" aria-hidden="true">
        <span className="fita" />
        <img src={Logo} alt="" />
      </div>
    </section>
  );
}
