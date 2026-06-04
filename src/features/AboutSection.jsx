import styles from '../App.module.css';

export default function AboutSection() {
  return (
    <section id="sobre" className={styles.section}>
      <div className={styles.sectionContainer}>
        <div>
          <p className={styles.sectionSubtitle}>Sobre Mim</p>
          <h2 className={styles.sectionTitle}>Desenvolvo experiências digitais com foco em clareza, performance e impacto.</h2>
          <p className={styles.sectionText}>
            Sou estudante de Ciência da Computação (1º semestre) com experiência em HTML, CSS e JavaScript. Tenho interesse em criar soluções funcionais e estou em busca da minha primeira oportunidade em TI para aprender e contribuir com projetos de impacto.
          </p>
        </div>
      </div>
    </section>
  );
}
