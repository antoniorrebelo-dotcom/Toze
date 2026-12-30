import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth";
import RaffleGridSetup from "../cocoloto/RaffleGridSetup";
import CocolotoLogo from "../assets/Logo_cocoloto.webp";
import { REGRAS } from "../content/regras";
import { PRIZES } from "../content/premios";
import Galeria from "../components/Galeria";
import { envioPublicos, urlFicheiro } from "../envios";
import { EVENTOS } from "../content/eventos";

const VIDEOS_COCOLOTO = EVENTOS.find((e) => e.id === "cocoloto")?.videos || [];
const FOTOS_COCOLOTO = EVENTOS.find((e) => e.id === "cocoloto")?.fotos || [];

// /cocoloto — tudo sobre o Cocoloto: o que é, quando, regras, prémios, rifas e fotos.
export function CocolotoHome() {
  const [fotos, setFotos] = useState([]);
  useEffect(() => {
    let ativo = true;
    envioPublicos("evento-cocoloto").then((l) => ativo && setFotos(l));
    return () => {
      ativo = false;
    };
  }, []);
  const galeria = [
    ...FOTOS_COCOLOTO,
    ...fotos
      .filter((f) => f.tipo === "foto")
      .map((f) => ({ src: urlFicheiro(f.id), alt: f.nome ? `Cocoloto, foto de ${f.nome}` : "Cocoloto" })),
  ];

  return (
    <>
      <section className="container section coco-topo">
        <img src={CocolotoLogo} alt="13.º Cócóloto Os Viscondes, Salreu 2026" className="coco-logo" width="673" height="549" />
        <div>
          <h1 className="titulo-pagina">Cocoloto</h1>
          <p className="papel coco-lead">
            O sorteio mais imprevisível de Salreu. Compra-se uma rifa, a vaca entra no campo dividido em
            quadrados e o primeiro quadrado onde ela fizer cocó dita o vencedor.
          </p>
          <dl className="coco-factos">
            <div>
              <dt>Quando</dt>
              <dd>Todos os anos, nas festas de São Martinho</dd>
            </div>
            <div>
              <dt>Onde</dt>
              <dd>Salreu</dd>
            </div>
            <div>
              <dt>Edições</dt>
              <dd>13, a última em 2026</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="container section coco-regras" id="regras">
        <div className="coco-colunas">
          <div>
            <h2 className="titulo">Como funciona</h2>
            <ol className="regras-lista">
              {REGRAS.itens.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="titulo">Prémios</h2>
            <ol className="premios-lista">
              {PRIZES.map((p, i) => (
                <li key={p.name} style={{ "--c": p.color }}>
                  <span className="premio-pos">{i + 1}.º</span> {p.name}
                </li>
              ))}
            </ol>
            <div className="coco-rifa">
              <p>
                <strong>Quer uma rifa?</strong> Fale connosco e dizemos-lhe onde a encontrar.
              </p>
              <Link className="btn" to="/contactos?assunto=Cocoloto">
                Perguntar pelas rifas
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container section coco-fotos">
        <h2 className="titulo">Fotos e vídeos</h2>
        {VIDEOS_COCOLOTO.length > 0 && (
          <div className="galeria-videos">
            {VIDEOS_COCOLOTO.map((v) => (
              <figure key={v.src}>
                <video src={v.src} poster={v.capa} controls playsInline preload="none" aria-label={v.alt} />
              </figure>
            ))}
          </div>
        )}
        {galeria.length > 0 ? (
          <Galeria fotos={galeria} />
        ) : (
          <p className="papel">Ainda não há fotos do Cocoloto no site. Tem alguma? Ajude-nos a juntá-las.</p>
        )}
        <p className="coco-enviar">
          <Link className="btn" to="/contactos?para=evento-cocoloto">
            Enviar fotos do Cocoloto
          </Link>
        </p>
      </section>
    </>
  );
}

// /cocoloto/regras — endereço antigo: as regras estão agora na página do Cocoloto.
export function CocolotoRegras() {
  useEffect(() => {
    const t = setTimeout(() => document.getElementById("regras")?.scrollIntoView({ block: "start" }), 50);
    return () => clearTimeout(t);
  }, []);
  return <CocolotoHome />;
}

// /cocoloto/gestao — com login
export function CocolotoGestao() {
  const { user } = useAuth();

  if (user === undefined) {
    return <p className="container section">A verificar sessão…</p>;
  }
  if (!user) return <Login />;
  return (
    <div className="cocoloto-app">
      <RaffleGridSetup />
    </div>
  );
}

export function Login({
  voltar = "/gestao",
  voltarTexto = "Área da organização",
  texto = "A gestão do sorteio do Cocoloto é só para a organização.",
  logo = CocolotoLogo,
  logoAlt = "Cocoloto Os Viscondes",
}) {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const r = await login(username.trim(), password);
    setBusy(false);
    if (!r.ok) setError(r.error);
  };

  return (
    <section className="container section login-wrap">
      <p className="back-link">
        <Link to={voltar}>← {voltarTexto}</Link>
      </p>
      <img src={logo} alt={logoAlt} className="login-logo" />
      <form className="login-card" onSubmit={submit}>
        <h1>Área reservada</h1>
        <p>{texto}</p>
        <label>
          Utilizador
          <input
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </label>
        <label>
          Palavra-passe
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button className="btn btn-lg" disabled={busy}>
          {busy ? "A entrar…" : "Entrar"}
        </button>
      </form>
    </section>
  );
}
