// components/Modal.tsx
'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef } from 'react';
import { ModalProps } from './Modal.types';

const Modal: React.FC<ModalProps> = (props) => {
  const { onClose, children } = props;

  const router = useRouter();
  const modalRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    onClose?.();
    router.back();
  }, [onClose, router]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [close]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0" onClick={close} aria-hidden="true" />

      <div
        ref={modalRef}
        className={`bg-surface animate-in fade-in zoom-in-95 relative grid max-h-[90vh] w-full max-w-6xl grid-cols-1 gap-0 overflow-hidden rounded-2xl shadow-2xl duration-200 md:grid-cols-2`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={close}
          className={`focus-visible:ring-primary absolute top-4 right-4 z-10 rounded-full bg-black/20 p-2 text-white transition-colors hover:bg-black/40 focus-visible:ring-2`}
          aria-label="Close modal"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="col-span-1 flex h-full flex-col md:col-span-2 md:flex-row">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
