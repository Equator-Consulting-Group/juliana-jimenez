import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { AboutSection } from "./components/AboutSection";
import { PassportSection } from "./components/PassportSection";
import { ProjectsShowcase } from "./components/ProjectsShowcase";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { LightboxModal } from "./components/LightboxModal";
import { PROJECTS, type Locale, type ProjectItem } from "./data/portfolio";

export function App() {
  const [locale, setLocale] = useState<Locale>("en");
  const [lightboxState, setLightboxState] = useState<{
    project: ProjectItem | null;
    index: number;
  }>({ project: null, index: 0 });

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const handleOpenLightbox = useCallback(
    (project: ProjectItem, assetIndex: number) => {
      setLightboxState({ project, index: assetIndex });
    },
    []
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, project: null }));
  }, []);

  const handleJumpToProject = useCallback((projectId: string) => {
    const el = document.getElementById(projectId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) {
      setLightboxState({ project: found, index: 0 });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F5] text-[#580B0B]">
        <Navbar locale={locale} onLocaleChange={setLocale} />
        <main>
          <Hero locale={locale} onQuickJumpProject={handleJumpToProject} />
          <AboutSection locale={locale} />
          <PassportSection
            locale={locale}
            onSelectProject={handleJumpToProject}
          />
          <ProjectsShowcase
            locale={locale}
            onOpenLightbox={handleOpenLightbox}
          />
          <ContactSection locale={locale} />
        </main>
        <Footer locale={locale} />
        <LightboxModal
          project={lightboxState.project}
          assetIndex={lightboxState.index}
          locale={locale}
          onClose={handleCloseLightbox}
          onChangeIndex={(nextIndex) =>
            setLightboxState((prev) => ({ ...prev, index: nextIndex }))
          }
        />
      </div>
    </MotionConfig>
  );
}

export default App;
