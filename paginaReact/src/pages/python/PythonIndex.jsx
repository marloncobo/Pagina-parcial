import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "../../styles/Index.css";
import { useState } from "react";

export default function PythonIndex() {
  const items = [
    { 
      to: "/python/estructuras-control", 
      title: "1) Estructuras de Control (decisiones y ciclos)", 
      desc: "Permiten tomar decisiones (if/elif/else) y repetir acciones utilizando bucles (for/while)." 
    },
    { 
      to: "/python/colecciones", 
      title: "2) Colecciones: Listas, Tuplas, Diccionarios", 
      desc: "Formas de almacenar y organizar datos para manipularlos de forma eficiente en Python." 
    },
  ];

  return (
    <div className="page">
      <Navbar />

      <main className="grow">
        <section className="container ji-wrap">
          <h1 class="ji-title">Python — Índice de temas</h1>

          <ul className="ji-accordion">
            {items.map((it) => (
              <AccordionItem 
                key={it.to} 
                to={it.to} 
                title={it.title} 
                desc={it.desc} 
              />
            ))}
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function AccordionItem({ to, title, desc }) {
  const [open, setOpen] = useState(false);

  return (
    <li className={`ji-item ${open ? "is-open" : ""}`}>
      <button
        className="ji-trigger"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={`panel-${to}`}
      >
        <span className="ji-title">{title}</span>
        <span className="ji-chevron" aria-hidden>▾</span>
      </button>

      <div id={`panel-${to}`} className="ji-panel">
        <p className="ji-desc">{desc}</p>
        <Link className="ji-cta" to={to}>ver lección</Link>
      </div>
    </li>
  );
}
