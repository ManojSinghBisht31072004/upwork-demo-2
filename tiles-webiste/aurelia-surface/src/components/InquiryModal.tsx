import { useEffect } from 'react';
import { X, Download, BookOpen } from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';
import { InquiryForm } from '@/components/InquiryForm';
import { downloadBrandCatalogue } from '@/utils/pdfGenerator';

export function InquiryModal() {
  const {
    inquiryModal,
    closeInquiryModal,
    isCatalogueModalOpen,
    closeCatalogueModal,
  } = useLocale();

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeInquiryModal();
        closeCatalogueModal();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [closeInquiryModal, closeCatalogueModal]);

  return (
    <>
      {inquiryModal.isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#242421]/65 backdrop-blur-xs p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
          onClick={closeInquiryModal}
        >
          <div
            className="bg-[#F6F4EF] border border-[#E7E0D5] w-full max-w-2xl p-6 sm:p-10 relative my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeInquiryModal}
              aria-label="Close inquiry modal"
              className="absolute top-5 right-5 p-2 text-[#242421]/70 hover:text-[#242421] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <p className="text-xs uppercase tracking-[0.16em] text-[#A58B68] mb-2">
              AURELIA SURFACES · Trade & Client Desk
            </p>
            <h2 id="inquiry-modal-title" className="font-serif text-3xl text-[#242421] mb-2">
              {inquiryModal.type}
            </h2>
            <p className="text-sm text-[#242421]/75 mb-6 leading-relaxed">
              Complete the specification request below. Sample shipments and quotations are demonstrated locally in this frontend prototype.
            </p>
            <InquiryForm
              inquiryType={inquiryModal.type}
              defaultProduct={inquiryModal.defaultProduct}
              compact
            />
          </div>
        </div>
      )}

      {isCatalogueModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#242421]/65 backdrop-blur-xs p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="catalogue-modal-title"
          onClick={closeCatalogueModal}
        >
          <div
            className="bg-[#F6F4EF] border border-[#E7E0D5] w-full max-w-xl p-6 sm:p-10 relative my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeCatalogueModal}
              aria-label="Close catalogue modal"
              className="absolute top-5 right-5 p-2 text-[#242421]/70 hover:text-[#242421] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#A58B68] mb-3">
              <BookOpen className="w-4 h-4" />
              <span>Architectural Documentation</span>
            </div>
            <h2 id="catalogue-modal-title" className="font-serif text-3xl text-[#242421] mb-3">
              2026 General Surface Catalogue
            </h2>
            <p className="text-sm text-[#242421]/75 leading-relaxed mb-6">
              Download the demonstration architectural index covering all 9 collections, rectified slab formats up to 160×320 cm, and ISO 10545 specification summaries.
            </p>
            <div className="bg-white border border-[#E7E0D5] p-5 mb-6 space-y-2 text-sm text-[#242421]/80">
              <div className="flex justify-between border-b border-[#E7E0D5] pb-2">
                <span>Document Format</span>
                <span className="font-mono text-xs tabular-nums">PDF 1.4 · Printable</span>
              </div>
              <div className="flex justify-between border-b border-[#E7E0D5] pb-2">
                <span>Collections Indexed</span>
                <span className="font-mono text-xs tabular-nums">9 Series · 16 Core Surfaces</span>
              </div>
              <div className="flex justify-between">
                <span>Edition</span>
                <span className="font-mono text-xs tabular-nums">International Trade 2026</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => downloadBrandCatalogue()}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#242421] text-[#F6F4EF] text-xs uppercase tracking-[0.15em] font-medium hover:bg-[#A58B68] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Catalogue PDF</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  closeCatalogueModal();
                }}
                className="px-5 py-3.5 border border-[#242421]/30 text-xs uppercase tracking-[0.15em] text-[#242421] hover:border-[#242421] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
