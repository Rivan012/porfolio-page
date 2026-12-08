import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { PORTFOLIO_CONFIG } from './data/portfolio';
import { useProjects } from './hooks/useProjects';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { projects, status, errorMessage, reload } = useProjects();

  return (
    <>
      <Header
        personName={PORTFOLIO_CONFIG.personName}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="konten-utama" tabIndex={-1}>
        <Hero config={PORTFOLIO_CONFIG} />
        <ProjectsSection
          projects={projects}
          status={status}
          errorMessage={errorMessage}
          onReload={reload}
        />
        <AboutSection config={PORTFOLIO_CONFIG} />
        <ContactSection config={PORTFOLIO_CONFIG} />
      </main>

      <Footer
        personName={PORTFOLIO_CONFIG.personName}
        footerNote={PORTFOLIO_CONFIG.footerNote}
      />
    </>
  );
}

export default App;
