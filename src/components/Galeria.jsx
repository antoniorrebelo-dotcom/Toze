import { useCallback, useEffect, useRef, useState } from "react";
import { miniatura } from "../miniaturas";

// Grelha de fotos; ao clicar abre em grande, com anterior/seguinte.
export default function Galeria({ fotos }) {
  const [aberta, setAberta] = useState(null); // índice da foto aberta
  const fechar = useCallback(() => setAberta(null), []);
  const mover = useCallback(
    (d) => setAberta((i) => (i === null ? i : (i + d + fotos.length) % fotos.length)),
    [fotos.length]
  );
  const botaoFechar = useRef(null);
  const origem = useRef(null);
  const toque = useRef(null);

  useEffect(() => {
    if (aberta === null) {
      origem.current?.focus();
      return;
    }
    botaoFechar.current?.focus();
    const onKey = (e) => {
      // o Tab fica dentro do visor (não vai parar à página por trás)
      if (e.key === "Tab") {
        const botoes = [...document.querySelectorAll(".visor button")];
        if (botoes.length) {
          const i = botoes.indexOf(document.activeElement);
          const prox = e.shiftKey ? (i <= 0 ? botoes.length - 1 : i - 1) : (i + 1) % botoes.length;
          e.preventDefault();
          botoes[prox].focus();
        }
      }
      if (e.key === "Escape") fechar();
      if (e.key === "ArrowRight") mover(1);
      if (e.key === "ArrowLeft") mover(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [aberta, fechar, mover]);

  return (
    <>
      <ul className="galeria">
        {fotos.map((f, i) => (
          <li key={f.src}>
            <button
              type="button"
              onClick={(e) => {
                origem.current = e.currentTarget;
                setAberta(i);
              }}
              aria-label={`Abrir foto: ${f.alt}`}
            >
              <img src={miniatura(f.src)} alt={f.alt} loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>

      {aberta !== null && (
        <div
          className="visor"
          role="dialog"
          aria-modal="true"
          aria-label="Foto ampliada"
          onClick={(e) => e.target === e.currentTarget && fechar()}
          onTouchStart={(e) => (toque.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (toque.current === null) return;
            const dx = e.changedTouches[0].clientX - toque.current;
            if (Math.abs(dx) > 50) mover(dx < 0 ? 1 : -1);
            toque.current = null;
          }}
        >
          <figure>
            <img src={fotos[aberta].src} alt={fotos[aberta].alt} />
            <figcaption>
              <span className="visor-contador">
                {aberta + 1} / {fotos.length}
              </span>
            </figcaption>
          </figure>
          {fotos.length > 1 && (
            <>
              <button type="button" className="visor-seta visor-ant" onClick={() => mover(-1)} aria-label="Foto anterior">
                ‹
              </button>
              <button type="button" className="visor-seta visor-seg" onClick={() => mover(1)} aria-label="Foto seguinte">
                ›
              </button>
            </>
          )}
          <button type="button" ref={botaoFechar} className="visor-fechar" onClick={fechar}>
            Fechar
          </button>
        </div>
      )}
    </>
  );
}
