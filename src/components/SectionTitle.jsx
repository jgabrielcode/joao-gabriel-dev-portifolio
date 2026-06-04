import styles from './SectionTitle.module.css';

export default function SectionTitle({ label, title }) {
  return (
    <div className={styles.sectionTitleWrapper}>
      <span className={styles.sectionLabel}>{label}</span>
      <h2 className={styles.sectionHeading}>{title}</h2>
    </div>
  );
}
