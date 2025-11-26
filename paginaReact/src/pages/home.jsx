import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/home.css";

/* ICONOS */
import { LuBrain, LuShieldCheck, LuZap } from "react-icons/lu";
import { SiPython } from "react-icons/si";
import { FaJava } from "react-icons/fa6";

export default function Home() {
  const slides = [
    {
      id: "python",
      title: "Aprende Python",
      subtitle: "Sintaxis simple • Datos • IA • Automatización",
      href: "/python",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1600&auto=format&fit=crop",
      logo: "https://cdn.worldvectorlogo.com/logos/python-5.svg",
    },
    {
      id: "java",
      title: "Aprende Java",
      subtitle: "POO sólida • Colecciones • Excepciones • JavaFX",
      href: "/java",
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1600&auto=format&fit=crop",
      logo: "https://cdn.worldvectorlogo.com/logos/java-14.svg",
    },
  ];

  const [index, setIndex] = useState(0);
  const timer = useRef(null);

  useEffect(() => {
    timer.current = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6500);
    return () => clearInterval(timer.current);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % slides.length);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + slides.length) % slides.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const box = {
    maxWidth: 1100,
    margin: "0 auto",
    padding: "64px 22px 96px", // ↑ un poco más de respiro
  };

  return (
    <>
      <Navbar />

      {/* ===== HERO (sin cambios) ===== */}
      <section className="hero" aria-roledescription="carrusel">
        {slides.map((s, i) => (
          <div
            key={s.id}
            className={`hero-slide ${i === index ? "is-active" : ""}`}
            style={{ backgroundImage: `url(${s.image})` }}
            aria-hidden={i !== index}
          />
        ))}
        <div className="hero-overlay" />

        <div className="hero-content">
          <div className="logo-wrap shift-up" aria-hidden>
            <img className="logo" src={slides[index].logo} alt={`${slides[index].id} logo`} />
          </div>

          <div className="hero-copy">
            <h1 className="hero-title">{slides[index].title}</h1>
            <p className="hero-sub">{slides[index].subtitle}</p>
            <Link className="hero-cta" to={slides[index].href}>
              Aprender {slides[index].id === "java" ? "Java" : "Python"}
            </Link>

            <div className="hero-dots" role="tablist" aria-label="slides">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  className={`hero-dot ${i === index ? "active" : ""}`}
                  onClick={() => setIndex(i)}
                  aria-label={`Ir a ${s.title}`}
                  aria-selected={i === index}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTENIDO ===== */}
      <main style={box}>
        <header className="section-head">
          <h1>Introducción a la Programación</h1>
          <p className="lead">
            Programar es traducir problemas del mundo real a pasos claros que una computadora pueda ejecutar.
            Aquí aprenderás a pensar de forma algorítmica, escribir código legible y construir pequeñas
            herramientas que resuelvan tareas diarias.
          </p>
          <p className="muted" style={{ marginTop: 8 }}>
            Partimos de conceptos esenciales (variables, control de flujo y funciones) y avanzamos hacia
            estructuras y buenas prácticas. Alternamos teoría breve, ejemplo guiado y un mini-reto.
          </p>
        </header>

        <section className="cards three">
          <article className="card accent">
            <h4><LuBrain className="ico" /> Resolución de problemas</h4>
            <p className="muted">Descomponer, modelar y testear ideas hasta llegar a una solución simple.</p>
          </article>
          <article className="card">
            <h4><LuShieldCheck className="ico" /> Buenas prácticas</h4>
            <p className="muted">Legibilidad, modularidad, manejo de errores y pruebas básicas.</p>
          </article>
          <article className="card">
            <h4><LuZap className="ico" /> Productividad</h4>
            <p className="muted">Automatización de tareas y flujo de trabajo ágil con scripts útiles.</p>
          </article>
        </section>

        {/* ===== TÍTULO NUEVO ===== */}
        <h2 className="section-title">Lenguajes de programación</h2>

        {/* ===== BLOQUES JAVA / PYTHON ===== */}
        <section className="split split-roomy">
          <div className="split-col accent-soft split-elevated">
            <h2><FaJava className="ico-title" /> Java</h2>
            <p>
              Lenguaje robusto y multi-plataforma ideal para backends, Android y software empresarial.
              Su enfoque POO y ecosistema maduro lo vuelven perfecto para proyectos de largo plazo.
            </p>
            <ul className="muted list-breathing">
              <li>POO: clases, herencia, interfaces, encapsulamiento.</li>
              <li>Excepciones y colecciones (List, Set, Map).</li>
              <li>Buenas prácticas y organización de proyectos.</li>
              <li>Primeros pasos con interfaces gráficas (JavaFX).</li>
            </ul>
            <p className="muted"><strong>Proyecto sugerido:</strong> Gestor de tareas con JSON.</p>

            {/* Se quitaron los botones "Ir a la ruta de Java" */}
            <Link to="/java#temario" className="link-btn ghost">Ver temario</Link>
          </div>

          <div className="split-col split-elevated">
            <h2><SiPython className="ico-title" /> Python</h2>
            <p>
              Sintaxis clara y curva de aprendizaje amable. Estándar en datos/IA y automatización.
              Ideal para pasar de idea a prototipo en minutos.
            </p>
            <ul className="muted list-breathing">
              <li>Control de flujo, funciones y módulos.</li>
              <li>Estructuras: listas, tuplas, diccionarios y conjuntos.</li>
              <li>Lectura/escritura de archivos y scripts de automatización.</li>
              <li>Puerta de entrada a datos/IA (NumPy, Pandas, notebooks).</li>
            </ul>
            <p className="muted"><strong>Proyecto sugerido:</strong> Automatizador de archivos.</p>

            {/* Se quitó "Ir a la ruta de Python" */}
            <Link to="/python#temario" className="link-btn ghost">Ver temario</Link>
          </div>
        </section>

        <h2 className="section-title" style={{ marginTop: 56 }}>Primeros proyectos</h2>
        <section className="cards three roomy-cards">
          <article className="card">
            <h4><SiPython className="ico" /> Automatizador de archivos (Python)</h4>
            <p className="muted">Script CLI que clasifica, renombra y mueve archivos según fecha y extensión.</p>
          </article>
          <article className="card accent">
            <h4><FaJava className="ico" /> Gestor de tareas (Java)</h4>
            <p className="muted">App con POO + colecciones + persistencia simple (JSON/archivo plano).</p>
          </article>
          <article className="card">
            <h4><LuZap className="ico" /> Conversor mixto</h4>
            <p className="muted">CLI en Python + GUI en JavaFX para convertir unidades y divisas.</p>
          </article>
        </section>
      </main>

      <Footer />
    </>
  );
}
