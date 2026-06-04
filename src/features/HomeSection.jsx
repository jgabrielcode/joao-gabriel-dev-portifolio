import { Link } from "react-router-dom";
import styles from "../App.module.css";
import homeStyles from "./HomeSection.module.css";
import profilePhoto from "../assets/images/foto.jpg";

export default function HomeSection() {
  return (
    <section
      id="home"
      className={`${styles.section} ${homeStyles.homeSection}`}
    >
      <div className={homeStyles.homeContainer}>
        {/* Espaço para foto profissional */}
        <div className={homeStyles.photoBox}>
          <img src={profilePhoto} alt="Foto de perfil de João Gabriel" />
        </div>

        {/* Conteúdo principal */}
        <div className={homeStyles.contentBox}>
          <h1 className={homeStyles.name}>João Gabriel</h1>
          <p className={homeStyles.title}>Desenvolvedor em formação</p>

          <div className={homeStyles.tagRow}>
            <span className={homeStyles.tag}>JavaScript</span>
            <span className={homeStyles.tag}>Lógica de Programação</span>
            <span className={homeStyles.tag}>HTML</span>
            <span className={homeStyles.tag}>CSS</span>
            <span className={homeStyles.tag}>Git</span>
            <span className={homeStyles.tag}>GitHub</span>
          </div>

          <div className={homeStyles.ctaWrapper}>
            <a
              href="#contato"
              className={styles.ctaButton}
              aria-label="Ir para contato"
            >
              <i className="bi bi-envelope"></i>
              Contato
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
