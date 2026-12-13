
import "./About.css";

type Language = "es" | "en";

interface AboutProps {
  language: Language;
}

const content = {
  en: {
    label: "01 / ABOUT",
    heading: (
      <>
        I transform complex challenges into
        <span> clear, purposeful digital solutions.</span>
      </>
    ),
    paragraph1:
      "I'm a software engineer with experience in web development and information systems. I enjoy turning ideas and business needs into reliable, functional digital solutions.",
    paragraph2:
      "My experience brings together software development, technology management, system integration and process improvement. I value clean code, thoughtful architecture and technology that makes people's work easier.",
    link: "Explore my experience",
    principles: [
      {
        number: "01",
        title: "Clarity first",
        description: "Making complex processes easier to understand and use.",
      },
      {
        number: "02",
        title: "Built to last",
        description: "Creating maintainable and reliable digital solutions.",
      },
      {
        number: "03",
        title: "Human-centered",
        description: "Using technology to solve real problems.",
      },
    ],
  },
  es: {
    label: "01 / SOBRE MÍ",
    heading: (
      <>
        Transformo desafíos complejos en
        <span> soluciones digitales claras y funcionales.</span>
      </>
    ),
    paragraph1:
      "Soy ingeniera de software con experiencia en desarrollo web y sistemas de información. Disfruto convertir ideas y necesidades del negocio en soluciones digitales confiables y funcionales.",
    paragraph2:
      "Mi experiencia integra desarrollo de software, gestión tecnológica, integración de sistemas y mejora de procesos. Valoro el código limpio, la arquitectura bien pensada y la tecnología que facilita el trabajo de las personas.",
    link: "Conoce mi experiencia",
    principles: [
      {
        number: "01",
        title: "Claridad primero",
        description: "Hacer que los procesos complejos sean más fáciles de entender y utilizar.",
      },
      {
        number: "02",
        title: "Construido para perdurar",
        description: "Crear soluciones digitales confiables y fáciles de mantener.",
      },
      {
        number: "03",
        title: "Enfoque humano",
        description: "Utilizar la tecnología para resolver problemas reales.",
      },
    ],
  },
};

function About({ language }: AboutProps) {
  const data = content[language];

  return (
    <section className="about-section" id="about">
      <div className="about-label">
        <span></span>
        {data.label}
      </div>

      <div className="about-main">
        <h2 className="about-heading">{data.heading}</h2>

        <div className="about-description">
          <p>{data.paragraph1}</p>
          <p>{data.paragraph2}</p>

          <a href="#experience" className="about-link">
            {data.link}
            <span aria-hidden="true"> →</span>
          </a>
        </div>
      </div>

      <div className="about-principles">
        {data.principles.map((principle) => (
          <article className="principle" key={principle.number}>
            <span className="principle-number">
              {principle.number}
            </span>

            <h3>{principle.title}</h3>

            <p>{principle.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default About;
