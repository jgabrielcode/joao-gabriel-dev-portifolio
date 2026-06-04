import { projects } from '../data/portfolioData';
import ProjectCard from '../components/ProjectCard';
import styles from '../App.module.css';

export default function ProjectsSection() {
  return (
    <section id="projetos" className={styles.section}>
      <div className={styles.sectionContainer}>
        <div>
          <p className={styles.sectionSubtitle}>Projetos</p>
          <h2 className={styles.sectionTitle}>Projetos com foco em resultados, clareza e apresentação profissional.</h2>
          <p className={styles.sectionText}>
            Mostro aqui projetos pensados para demonstrar experiência em front-end e comunicação visual para empresas.
          </p>
        </div>

        <div className={styles.gridTwo}>
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
