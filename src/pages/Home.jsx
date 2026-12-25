import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/logo-viscondes.webp";
import LogoAntigo from "../assets/logo-viscondes-antigo.webp";
import { EVENTOS } from "../content/eventos";
import { CARNAVAL } from "../content/carnaval";
import MaquinaNodoa from "../components/MaquinaNodoa";
import { miniatura } from "../miniaturas";
import ContagemCarnaval from "../components/ContagemCarnaval";
import VideoInicio from "../assets/inicio-video.mp4";
import VideoInicioCapa from "../assets/inicio-video-capa.jpg";
import VideoInicioLeve from "../assets/inicio-video-leve.mp4";
import M2026 from "../assets/carnaval-2026-fb-10.jpg";
import M2025 from "../assets/carnaval-2025-z-2.jpg";
import M2024 from "../assets/carnaval-2024-6.jpg";
import M2023 from "../assets/carnaval-2023-z-13.jpg";
import M2018 from "../assets/carnaval-2018-fb-21.jpg";
import M2017 from "../assets/carnaval-2017-fb-7.jpg";

// Uma foto de cada um de seis Carnavais: leva à galeria desse ano.
const MOMENTOS = [
  { ano: 2026, src: M2026 },
  { ano: 2025, src: M2025 },
  { ano: 2024, src: M2024 },
  { ano: 2023, src: M2023 },
  { ano: 2018, src: M2018 },
  { ano: 2017, src: M2017 },
];

export default function Home() {
  // Os três Carnavais mais recentes, incluindo o que aí vem ("Em breve").
  const comCorso = CARNAVAL.filter((c) => c.corso);
  const recentes = comCorso.slice(0, 3);
  // Quem tem as animações desligadas vê só a imagem parada.
  const video = useRef(null);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) video.current?.pause();
  }, []);
  return (
    <>
      <section className="hero hero-video">
        <video
          ref={video}
          className="hero-fundo"
          poster={VideoInicioCapa}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          {/* no telemóvel, uma versão mais leve (o ecrã é pequeno e os dados móveis contam) */}
          <source src={VideoInicioLeve} type="video/mp4" media="(max-width: 700px)" />
          <source src={VideoInicio} type="video/mp4" />
        </video>
        <div className="hero-veu" aria-hidden="true" />
        <div className="container hero-inner">
          <div>
            <h1 className="sr-only">Os Viscondes de Salreu</h1>
            <p className="hero-assinatura">
              <span>Os Viscondes</span>
              <span>a rockar</span>
              <span>desde 2007</span>
            </p>
            <p className="hero-links">
              <Link className="btn" to="/grupo">
                Conhecer o grupo
              </Link>
            </p>
          </div>
          <div className="colagem" aria-hidden="true">
            <div className="cartaz cartaz-1">
              <span className="fita" />
              <img src={Logo} alt="" />
            </div>
            <div className="cartaz cartaz-2">
              <span className="fita" />
              <img src={LogoAntigo} alt="" />
            </div>
          </div>
        </div>
      </section>

      <ContagemCarnaval />

      <section className="bloco">
        <div className="container">
          <div className="bloco-topo">
            <h2 className="titulo">Carnavais</h2>
            <Link className="btn" to="/carnaval">
              Ver todos os anos
            </Link>
          </div>
          <div className="cartazes">
            {recentes.map((c) => (
              <Link key={c.year} to="/carnaval" className="cartaz-ano">
                <span className="ano">
                  {c.year}
                  {c.brevemente && <span className="carimbo-breve">{c.brevemente}</span>}
                </span>
                {c.animacao === "nodoa" ? (
                  <MaquinaNodoa />
                ) : (
                  <img src={c.images?.[0]?.src || Logo} alt="" loading="lazy" />
                )}
                <h3>{c.corso.tema}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bloco momentos-bloco" aria-labelledby="momentos-titulo">
        <div className="container">
          <div className="bloco-topo">
            <h2 className="titulo" id="momentos-titulo">
              Na rua
            </h2>
            <Link className="btn" to="/contactos?fotos">
              Tem fotos nossas? Envie
            </Link>
          </div>
        </div>
        <ul className="momentos">
          {MOMENTOS.map((m) => (
            <li key={m.ano}>
              <Link to={`/galeria/carnaval/${m.ano}`}>
                <img src={miniatura(m.src)} alt={`Os Viscondes no Carnaval ${m.ano}`} loading="lazy" width="480" height="320" />
                <span>{m.ano}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bloco bloco-roxo">
        <div className="container">
          <h2 className="titulo">Eventos</h2>
          <ul className="lista-eventos">
            {EVENTOS.map((e) => (
              <li key={e.id}>
                <Link to={`/eventos#${e.id}`} className={e.id === "cocoloto" ? "destaque" : ""}>
                  <strong>{e.name}</strong>
                  <span>{e.resumo}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
