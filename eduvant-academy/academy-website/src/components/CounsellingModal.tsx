import { useEffect } from 'react';
import { X } from 'lucide-react';
import { EnquiryForm } from './EnquiryForm';

interface CounsellingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProgram?: string;
}

export function CounsellingModal({
  isOpen,
  onClose,
  defaultProgram,
}: CounsellingModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09162B]/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="counselling-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#E4E0D8] pb-4">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#9A742B] uppercase">
              Academic &amp; Admissions Advisory
            </p>
            <h2
              id="counselling-modal-title"
              className="mt-1 font-display text-2xl font-semibold text-[#0F2342]"
            >
              Book a Counselling Session
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Schedule a 1:1 diagnostic consultation for Indian competitive exams, SAT/IELTS, or international admissions.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close counselling dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#E4E0D8] bg-white text-slate-700 hover:text-[#0F2342]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <EnquiryForm mode="counselling" defaultProgram={defaultProgram} compact />
      </div>
    </div>
  );
}
