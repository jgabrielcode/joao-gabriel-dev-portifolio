import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project }) {
  return (
    <article className={`${styles.card} ${styles.projectCard}`}>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className={styles.tagRow}>
        {project.tags.map((tag) => (
          <span key={tag} className={styles.tag}>
            {tag}
          </span>
        ))}
      </div>
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.projectLink}
        >
          Acessar projeto
        </a>
      )}
    </article>
  );
}
