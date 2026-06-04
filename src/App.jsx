import { useEffect } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeSection from './features/HomeSection';
import AboutSection from './features/AboutSection';
import SkillsSection from './features/SkillsSection';
import ProjectsSection from './features/ProjectsSection';
import ContactSection from './features/ContactSection';
import styles from './App.module.css';

function ScrollToSection() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname.replace('/', '') || 'home';
    const element = document.getElementById(path);

    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [location.pathname]);

  return null;
}

function HomePage() {
  return (
    <div className={styles.pageWrapper}>
      <HomeSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
}

function NotFound() {
  return (
    <main className={styles.notFound}>
      <h1>404</h1>
      <p>Página não encontrada.</p>
      <Link to="/" className={styles.ctaButton}>
        Voltar para o portfólio
      </Link>
    </main>
  );
}

function App() {
  return (
    <div className={styles.app}> 
      <Navbar />
      <Routes>
        <Route path="/" element={<> <ScrollToSection /> <HomePage /> </>} />
        <Route path="/:section" element={<> <ScrollToSection /> <HomePage /> </>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
