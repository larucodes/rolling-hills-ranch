import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-md w-[calc(100vw-2.5rem)] bg-[#1E352B] text-[#F7F5F0] border border-[#345445] rounded-sm px-5 py-4 shadow-lg flex items-start gap-3 transition-all duration-200"
    >
      <CheckCircle2 className="w-5 h-5 text-[#E0A98F] shrink-0 mt-0.5" />
      <p className="text-sm leading-relaxed flex-1">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="text-[#CBD6CE] hover:text-white p-0.5 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A98F] rounded-sm"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
