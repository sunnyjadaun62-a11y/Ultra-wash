"use client";

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  const visible = Boolean(message);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 right-6 z-50 transform transition-all duration-300 pointer-events-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0"
      }`}
    >
      <div className="surface-dark text-white px-4 py-3 rounded-xl border border-white/15 shadow-xl flex items-center gap-2.5">
        <span className="w-2 h-2 rounded-full bg-[#16A34A] shrink-0" />
        <span className="text-sm font-medium">{message ?? ""}</span>
      </div>
    </div>
  );
}
