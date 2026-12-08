import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CounsellingModal } from './CounsellingModal';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

interface CounsellingContextValue {
  openCounselling: (programTitle?: string) => void;
}

const CounsellingContext = createContext<CounsellingContextValue>({
  openCounselling: () => {},
});

export function useCounselling(): CounsellingContextValue {
  return useContext(CounsellingContext);
}

export function Layout({ children }: { children: ReactNode }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<string | undefined>(undefined);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  const openCounselling = (programTitle?: string) => {
    setSelectedProgram(programTitle);
    setModalOpen(true);
  };

  return (
    <CounsellingContext.Provider value={{ openCounselling }}>
      <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#111827]">
        <Navbar onOpenCounselling={() => openCounselling()} />
        <main className="flex-1">{children}</main>
        <Footer onOpenCounselling={() => openCounselling()} />
        <CounsellingModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          defaultProgram={selectedProgram}
        />
      </div>
    </CounsellingContext.Provider>
  );
}
