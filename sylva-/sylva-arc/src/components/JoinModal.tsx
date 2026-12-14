import { useEffect } from 'react';
import { ArrowRight, Phone, Send, X } from 'lucide-react';
import { CLUB_CONFIG } from '@/config';
import { useLanguage } from '@/hooks/useLanguage';

interface JoinModalProps {
  open: boolean;
  onClose: () => void;
  onGoToForm: () => void;
}

export function JoinModal({ open, onClose, onGoToForm }: JoinModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="join-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1F18]/85 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-sm border border-[#B89A62]/35 bg-[#F1EBDD] p-7 text-[#172D23] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 id="join-modal-title" className="font-serif text-2xl font-semibold text-[#172D23]">
            {t.joinModal.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.joinModal.close}
            className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#493B2D]/20 text-[#493B2D] transition-colors hover:border-[#172D23] hover:text-[#172D23] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#493B2D]">
          {t.joinModal.subtitle}
        </p>

        <div className="mt-6 space-y-3">
          <a
            href={CLUB_CONFIG.telegramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-between rounded-sm bg-[#172D23] px-4 py-3 text-sm font-semibold text-[#F1EBDD] transition-colors hover:bg-[#526747]"
          >
            <span className="flex items-center gap-2.5">
              <Send className="h-4 w-4 text-[#B89A62]" aria-hidden="true" />
              <span>{t.joinModal.telegramBtn}</span>
            </span>
            <span className="text-xs text-[#D4BA86]">{CLUB_CONFIG.telegramHandle}</span>
          </a>

          <a
            href={CLUB_CONFIG.phoneHref}
            className="flex w-full items-center justify-between rounded-sm border border-[#493B2D]/25 bg-[#EAE2D0] px-4 py-3 text-sm font-semibold text-[#172D23] transition-colors hover:border-[#172D23]"
          >
            <span className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-[#526747]" aria-hidden="true" />
              <span>{t.joinModal.phoneBtn}</span>
            </span>
            <span className="text-xs text-[#493B2D] tabular-nums">{CLUB_CONFIG.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToForm();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#B89A62] px-4 py-3 text-sm font-semibold text-[#172D23] transition-colors hover:bg-[#D4BA86] cursor-pointer"
          >
            <span>{t.joinModal.scrollFormBtn}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
