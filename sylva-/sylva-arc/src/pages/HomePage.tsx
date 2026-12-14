import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { TRAINING_PROGRAMS } from '@/data/trainings';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { WhyJoinSection } from '@/components/WhyJoinSection';
import { TrainingSection } from '@/components/TrainingSection';
import { GallerySection } from '@/components/GallerySection';
import { ContactSection } from '@/components/ContactSection';
import { FinalCtaSection } from '@/components/FinalCtaSection';
import { Footer } from '@/components/Footer';
import { JoinModal } from '@/components/JoinModal';

const ROUTE_TO_SECTION: Record<string, string> = {
  '/': 'home',
  '/about': 'about',
  '/training': 'training',
  '/gallery': 'gallery',
  '/contact': 'contact',
};

export function HomePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedProgramId, setSelectedProgramId] = useState<string>(TRAINING_PROGRAMS[0].id);
  const [joinModalOpen, setJoinModalOpen] = useState(false);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const targetId = ROUTE_TO_SECTION[location.pathname];
    if (targetId && targetId !== 'home') {
      const timer = window.setTimeout(() => scrollToSection(targetId), 60);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [location.pathname, scrollToSection]);

  const handleSelectProgram = (programId: string) => {
    setSelectedProgramId(programId);
    navigate('/contact');
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#F1EBDD] text-[#172D23]">
      <Navbar
        onNavigateSection={(id) => scrollToSection(id)}
        onOpenJoinModal={() => setJoinModalOpen(true)}
      />

      <main>
        <HeroSection
          onDiscoverClub={() => {
            navigate('/about');
            scrollToSection('about');
          }}
          onJoinTraining={() => {
            navigate('/training');
            scrollToSection('training');
          }}
        />
        <AboutSection />
        <WhyJoinSection />
        <TrainingSection onSelectProgram={handleSelectProgram} />
        <GallerySection />
        <ContactSection selectedProgramId={selectedProgramId} />
        <FinalCtaSection onJoinCommunity={() => setJoinModalOpen(true)} />
      </main>

      <Footer onNavigateSection={(id) => scrollToSection(id)} />

      <JoinModal
        open={joinModalOpen}
        onClose={() => setJoinModalOpen(false)}
        onGoToForm={() => {
          navigate('/contact');
          scrollToSection('contact');
        }}
      />
    </div>
  );
}
