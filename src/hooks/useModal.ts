'use client';

import { useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';

type UseModalProps = {
  onClose?: () => void;
};

export const useModal = (props: UseModalProps) => {
  const { onClose } = props;
  const router = useRouter();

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

  return { close };
};
