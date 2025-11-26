import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "../../styles/Index.css";
import { useState } from "react";

export default function JavaIndex() {
  const items = [
    { to: "/java/poo", title: "1) Paradigma de Programación POO", desc: "Modelo que organiza el software en objetos con estado y comportamiento. Base para reutilizar y mantener código." },
    { to: "/java/clase", title: "2) Clase", desc: "Plantilla que define atributos y métodos de los objetos. Describe la estructura y el comportamiento." },
    { to: "/java/metodo-atributo", title: "3) Método / Atributo", desc: "Los atributos guardan datos; los métodos realizan acciones o cálculos sobre esos datos." },
    { to: "/java/visibilidad", title: "4) Visibilidad (public, private, protected)", desc: "Controla qué partes del programa pueden acceder a un miembro. Clave para el encapsulamiento." },
    { to: "/java/encapsulamiento", title: "5) Encapsulamiento – Getters/Setters", desc: "Protege los datos internos y expone acceso seguro mediante métodos." },
    { to: "/java/constructores", title: "6) Constructor / Sobrecarga", desc: "Inicializa objetos. La sobrecarga permite varias formas de crearlos según parámetros." },
    { to: "/java/herencia-agregacion", title: "7) Agregación / Herencia", desc: "Relaciones entre clases: reutilización por herencia y composición por agregación." },
    { to: "/java/abstractos", title: "8) Métodos y Clases Abstractos", desc: "Definen contratos parciales que las subclases deben implementar." },
    { to: "/java/final", title: "9) final (clases, métodos, atributos)", desc: "Restringe modificaciones: constantes, métodos no sobrescribibles y clases no heredables." },
    { to: "/java/interfaces", title: "10) Interfaces", desc: "Contratos de métodos para múltiples capacidades sin herencia múltiple de implementación." },
    { to: "/java/excepciones", title: "11) Excepciones", desc: "Mecanismo para manejar errores sin interrumpir el flujo normal del programa." },
    { to: "/java/hilos", title: "12) Hilos", desc: "Ejecución concurrente para realizar varias tareas en paralelo." },
    { to: "/java/listas", title: "13) Listas (ArrayList)", desc: "Colección dinámica para almacenar elementos y operar sobre ellos." },
    { to: "/java/enum", title: "14) Enum", desc: "Tipo especial para conjuntos finitos de constantes con comportamiento." },
    { to: "/java/javafx", title: "15) JavaFX", desc: "Framework para crear interfaces gráficas modernas en Java." },
    { to: "/java/serializacion", title: "16) Serialización y Manejo de Archivos", desc: "Guardar y leer objetos y datos desde disco de forma segura." },
  ];

  return (
    <div className="page">
      <Navbar />

      <main className="grow">
        <section className="container ji-wrap">
          <h1 class="ji-title">Java — Índice de temas</h1>

          <ul className="ji-accordion">
            {items.map((it) => (
              <AccordionItem key={it.to} to={it.to} title={it.title} desc={it.desc} />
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
