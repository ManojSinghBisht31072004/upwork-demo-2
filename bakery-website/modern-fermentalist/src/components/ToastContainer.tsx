import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useBakery } from '@/context/BakeryContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useBakery();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'success'
            ? CheckCircle2
            : toast.type === 'error'
              ? AlertCircle
              : Info;
        const accentColor =
          toast.type === 'success'
            ? 'text-[#3D6B52]'
            : toast.type === 'error'
              ? 'text-[#B91C1C]'
              : 'text-[#B45B3E]';

        return (
          <div
            key={toast.id}
            role="status"
            className="pointer-events-auto bg-[#FAF7F2] border border-[#2A1E17]/15 shadow-lg rounded-xl p-4 flex items-start gap-3 transition-all duration-200"
          >
            <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${accentColor}`} strokeWidth={1.8} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#2A1E17] leading-snug">{toast.title}</p>
              {toast.description && (
                <p className="text-xs text-[#5C473B] mt-0.5 leading-relaxed">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="p-1 text-[#7C685A] hover:text-[#2A1E17] transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
