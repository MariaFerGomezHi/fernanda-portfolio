import { useState } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import AnimatedNetwork from "./components/AnimatedNetwork/AnimatedNetwork";
import About from "./components/About/About";

function App() {
  const [language, setLanguage] = useState<"es" | "en">("en");

  return (
    <>
      <Header
        language={language}
        onLanguageChange={setLanguage}
      />

      <main className="hero" id="home">
        <div className="hero-content">
          <span className="availability">
            <span className="status-dot"></span>
            {language === "en"
              ? "OPEN TO NEW OPPORTUNITIES"
              : "ABIERTA A NUEVAS OPORTUNIDADES"}
          </span>

          <h1>
            María Fernanda
            <span>Gómez</span>
          </h1>

          <h2>SOFTWARE ENGINEER</h2>

          <p>
            {language === "en"
              ? "Building digital solutions through software engineering, technology and innovation."
              : "Construyendo soluciones digitales mediante ingeniería de software, tecnología e innovación."}
          </p>

          <div className="hero-actions">
            <button>
              {language === "en" ? "Explore my projects" : "Explorar mis proyectos"} →
            </button>

            <button className="secondary-button">
              {language === "en" ? "Download CV" : "Descargar CV"} ↓
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <AnimatedNetwork />
        </div>
      </main>

      <About language={language} />
    </>
  );
}

export default App;
