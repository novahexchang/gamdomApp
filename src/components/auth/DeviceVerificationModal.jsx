import React, { useEffect, useRef } from "react";
import useCountdown from "../../hooks/useCountdown";

/**
 * DeviceVerificationModal
 *
 * Props:
 *  - open      {boolean}   whether the modal is visible
 *  - onClose   {function}  called when the user manually closes the modal
 *  - duration  {number}    countdown seconds (default 50)
 *  - onFinish  {function}  called when the countdown reaches 0
 */
const DeviceVerificationModal = ({
  open,
  onClose,
  duration = 50,
  onFinish,
}) => {
  const closeButtonRef = useRef(null);

  const { secondsLeft } = useCountdown(duration, open, onFinish);

  // ── Accessibility: close on ESC ──────────────────────────────────────────
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  // ── Accessibility: focus the close button when modal opens ───────────────
  useEffect(() => {
    if (open) {
      // Small delay so the enter animation has started
      const t = setTimeout(() => closeButtonRef.current?.focus(), 50);
      return () => clearTimeout(t);
    }
  }, [open]);

  return (
    <>
      {/* ── Keyframe styles injected once ─────────────────────────────────── */}
      <style>{`
        @keyframes modalEnter {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        @keyframes modalExit {
          from { opacity: 1; transform: translateY(0);    }
          to   { opacity: 0; transform: translateY(32px); }
        }
        .modal-enter { animation: modalEnter 300ms ease forwards; }
        .modal-exit  { animation: modalExit  250ms ease forwards; }
      `}</style>

      {/* ── Portal-like fixed container ────────────────────────────────────── */}
      <div
        aria-live="polite"
        className={`fixed inset-x-0 bottom-8 z-50 flex justify-center px-4 pointer-events-none
          ${open ? "modal-enter" : "modal-exit"}`}
        style={{ display: open ? undefined : "none" }}
      >
        {/* ── Modal card ──────────────────────────────────────────────────── */}
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Device Verification Required"
          className="pointer-events-auto w-full max-w-[480px] bg-white rounded-[18px] shadow-2xl p-6"
        >
          <div className="flex items-start gap-4">
            {/* ── Left: red circle with white X ─────────────────────────── */}
            <div className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-full bg-red-500 mt-0.5">
              {/* X icon (Lucide-style SVG) */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </div>

            {/* ── Centre: text content ───────────────────────────────────── */}
            <div className="flex-1 min-w-0">
              {/* Top label */}
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">
                Failed
              </p>

              {/* Main message */}
              <p className="text-sm text-gray-800 leading-relaxed">
                Please first verify your device by clicking the link in the
                email we sent to you to continue.
              </p>
            </div>

            {/* ── Right: close button ────────────────────────────────────── */}
            <button
              ref={closeButtonRef}
              onClick={onClose}
              aria-label="Close notification"
              className="flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400 mt-0.5"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3.5 h-3.5 text-gray-500"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* ── Countdown progress bar ─────────────────────────────────────── */}
          <div className="mt-4 h-1 w-full bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-red-400 rounded-full transition-all duration-1000 ease-linear"
              style={{ width: `${(secondsLeft / duration) * 100}%` }}
            />
          </div>
          <p className="mt-1.5 text-right text-xs text-gray-400">
            Redirecting in {secondsLeft}s…
          </p>
        </div>
      </div>
    </>
  );
};

export default DeviceVerificationModal;
