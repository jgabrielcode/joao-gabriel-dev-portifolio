import styles from "../App.module.css";
import contactStyles from "./ContactSection.module.css";

export default function ContactSection() {
  const contacts = [
    {
      icon: "bi-linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/joaogabrieldefreitas/",
      target: "_blank",
    },
    {
      icon: "bi-github",
      label: "GitHub",
      url: "https://github.com/jgabrielcode",
      target: "_blank",
    },
    {
      icon: "bi-whatsapp",
      label: "WhatsApp",
      url: "https://wa.me/5511932198550?text=Olá%20João,%20gostaria%20de%20conversar",
      target: "_blank",
    },
    {
      icon: "bi-instagram",
      label: "Instagram",
      url: "https://www.instagram.com/j_gabrielcode/",
      target: "_blank",
    },
    {
      icon: "bi-file-earmark-pdf",
      label: "Currículo",
      url: "#seu-curriculo.pdf",
      target: "_blank",
    },
  ];

  return (
    <section id="contato" className={styles.section}>
      <div className={styles.sectionContainer}>
        <div>
          <p className={styles.sectionSubtitle}>Contato</p>
          <p className={styles.sectionText}>
            Me encontre nas redes sociais ou envie uma mensagem via WhatsApp.
            Respondo com clareza e rapidez.
          </p>
        </div>

        <div className={contactStyles.contactGrid}>
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.url}
              target={contact.target}
              rel={contact.target === "_blank" ? "noopener noreferrer" : ""}
              className={contactStyles.contactButton}
              aria-label={contact.label}
            >
              <i className={`bi ${contact.icon}`}></i>
              <span>{contact.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
