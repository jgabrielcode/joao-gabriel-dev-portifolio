import { skills } from "../data/portfolioData";
import styles from "../App.module.css";

export default function SkillsSection() {
  return (
    <section id="habilidades" className={styles.section}>
      <div className={styles.sectionContainer}>
        <div>
          <p className={styles.sectionSubtitle}>Habilidades</p>
          <h2 className={styles.sectionTitle}>
            Ferramentas e tecnologias que utilizo para criar soluções digitais
            funcionais e de qualidade.
          </h2>
        </div>

        <div className={styles.gridThree}>
          {skills.map((skill) => (
            <div
              key={skill.category}
              className={`${styles.card} ${styles.glowCard}`}
            >
              <h3>{skill.category}</h3>
              <div className={styles.tagRow}>
                {skill.items.map((item) => (
                  <span key={item} className={styles.skillTag}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
