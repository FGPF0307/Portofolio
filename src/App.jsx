import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import "./App.css";
import "./minimal.css";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import { RoleRotator } from "./components/Extras";

function App() {
  return (
    <div className="app">
      {/* ================= NAVBAR ================= */}
      <nav className="navbar">

        <a href="/" className="logo">
          F
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="/Farrel%20Ganendra%20P.%20F.%20CV.pdf" download="CV-Farrel-Ganendra.pdf">CV</a>
        </div>

        <a href="#contact" className="nav-contact">
          Let's Talk
          <ArrowUpRight size={16} />
        </a>

      </nav>


      {/* ================= HERO ================= */}
      <main>

        <section className="hero">

          {/* LEFT SIDE */}
          <div className="hero-content">

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              I'm
              <br />

              <span className="highlight">
                Farrel.
              </span>
            </motion.h1>


            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Computer Science student who loves building
              digital experiences, exploring technology,
              and turning ideas into something real.
            </motion.p>

            <RoleRotator />


            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
            >

              <a
                href="#projects"
                className="primary-button"
              >
                Explore My Work
                <ArrowUpRight size={18} />
              </a>


              <a
                href="#about"
                className="secondary-button"
              >
                More About Me
              </a>

              <a
                href="/Farrel%20Ganendra%20P.%20F.%20CV.pdf"
                download="CV-Farrel-Ganendra.pdf"
                className="secondary-button"
              >
                <Download size={16} />
                Download CV
              </a>

            </motion.div>

          </div>


          {/* ================= RIGHT SIDE ================= */}
          <motion.div
            className="hero-visual"

            initial={{ opacity: 0, y: 24 }}

            animate={{ opacity: 1, y: 0 }}

            transition={{
              duration: 1,
              delay: 0.3
            }}
          >

            {/* Photo */}
            <div className="photo-card">

              <div className="photo-placeholder">
                <img
                  className="photo-img"
                  src="/Foto%20Profile.png"
                  alt="Farrel"
                  onError={(e) => e.currentTarget.remove()}
                />
                Photo
              </div>


            </div>

          </motion.div>

        </section>


        {/* ================= QUICK INTRO ================= */}
        <section className="quick-intro">

          <div className="intro-line"></div>

          <p>
            A little corner of the internet where I document
            what I learn, what I build, and where I'm going.
          </p>

          <div className="intro-line"></div>

        </section>


        {/* ================= TEMPORARY SECTIONS ================= */}

        <AboutSection />

        <SkillsSection />

        <ProjectsSection />

        <ContactSection />

      </main>

    </div>
  );
}

export default App;