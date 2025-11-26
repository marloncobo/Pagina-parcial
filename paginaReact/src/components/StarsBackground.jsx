import { useEffect, useRef } from "react";

/**
 * CLON del CodePen (HTML/CSS/JS Estrellas)
 * - Genera <span> como en el pen
 * - size = 8 + (Math.random() * -10)   // igual que el pen
 * - top/left aleatorios
 * - animación CSS 'animate'
 */
export default function StarsBackground() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    let running = true;

    function createSquare() {
      if (!running) return;

      const square = document.createElement("span");

      // == MISMA LÓGICA QUE EL PEN ==
      const size = Math.random() * -10;       // puede reducir hasta -10
      const px = 8 + size;                    // 8 + negativo → 0..8 aprox

      // para evitar tamaños <=0 en algunos navegadores, clamp mínimo 1px
      const finalPx = Math.max(1, px);

      square.style.width = finalPx + "px";
      square.style.height = finalPx + "px";

      square.style.top = Math.random() * innerHeight + "px";
      square.style.left = Math.random() * innerWidth + "px";

      // glow similar
      square.style.boxShadow = "0 0 10px rgba(255,255,255,.9)";
      square.className = "star-dot";

      section.appendChild(square);

      // el pen deja la animación en CSS; aquí quitamos el span al terminar
      const DURATION_MS = 8000; // 8s (ajústalo si tu pen usa otro valor)
      setTimeout(() => square.remove(), DURATION_MS);
    }

    // densidad similar al pen (cada ~120ms)
    const interval = setInterval(createSquare, 120);

    // arranque con varias
    for (let i = 0; i < 80; i++) createSquare();

    return () => {
      running = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      {/* CSS calcado al estilo del pen */}
      <style>{`
        .stars-wrapper {
          position: fixed;
          inset: 0;
          z-index: -1;            /* siempre detrás */
          overflow: hidden;
          background: #000;       /* igual al pen */
          pointer-events: none;   /* no bloquea clics */
        }
        /* cada "estrella" */
        .star-dot {
          position: absolute;
          display: block;
          background: #fff;
          border-radius: 50%;
          animation: animate 8s linear infinite; /* igual que el pen */
        }

        /* Animación estilo pen (caída hacia abajo).
           Si en tu CodePen las estrellas suben, invierte el translateY: */
        @keyframes animate {
          0%   { transform: translateY(0); }
          100% { transform: translateY(1000px); }
        }
      `}</style>

      <section className="stars-wrapper" ref={sectionRef} />
    </>
  );
}
