// src/components/TopicLayout.jsx
import "../styles/layout.css";

export default function TopicLayout({
  title,
  imgSrc,
  imgAlt = "",
  videoSrc,          // https://www.youtube.com/embed/VIDEO_ID
  intro = "",
  sections = [],     // [{ h, p, code, lang }]
  resources = [],    // [{ label, href }]
}) {
  return (
    <article className="tl-article">

      {/* === ENCABEZADO === */}
      <header className="tl-hero">
        <h1 className="tl-title">{title}</h1>
        {intro && <p className="tl-intro">{intro}</p>}
      </header>

      {/* === IMAGEN / VIDEO === */}
      {imgSrc && (
        <figure className="tl-media">
          <img className="tl-img" src={imgSrc} alt={imgAlt || title} />
        </figure>
      )}

      {videoSrc && (
        <div className="tl-video-wrap">
          <iframe
            className="tl-video"
            src={videoSrc}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      )}

      {/* === SECCIONES DE CONTENIDO === */}
      {sections.map((s, i) => (
        <section key={i} className="tl-section">
          {s.h && <h2 className="tl-h2">{s.h}</h2>}
          {s.p && <p className="tl-p">{s.p}</p>}

          {s.code && (
            <pre className={`tl-code ${s.lang ? `lang-${s.lang}` : ""}`}>
              <code>{s.code}</code>
            </pre>
          )}
        </section>
      ))}

      {/* === RECURSOS SUGERIDOS === */}
      {resources.length > 0 && (
        <section className="tl-resources">
          <h3 className="tl-h3">Recursos sugeridos</h3>
          <ul className="tl-list">
            {resources.map((r, i) => (
              <li key={i}>
                <a
                  className="tl-link"
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

    </article>
  );
}
