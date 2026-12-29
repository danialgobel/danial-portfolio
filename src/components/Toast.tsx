import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Info } from 'lucide-react';
import { EASE_OUT } from '../utils/animationVariants';

interface ToastContextType {
  showToast: (message: string, type?: 'success' | 'info') => void;
}

const ToastContext = createContext<ToastContextType>({
  showToast: () => {},
});

export const useToast = () => useContext(ToastContext);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info'; id: number } | null>(null);

  const showToast = useCallback((message: string, type: 'success' | 'info' = 'success') => {
    const id = Date.now();
    setToast({ message, type, id });
    globalThis.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 2800);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        className="fixed right-4 sm:right-6 z-[110] pointer-events-none flex flex-col items-end"
        style={{ bottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
        aria-live="polite"
      >
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, transform: 'translateY(100%)' }}
              animate={{ opacity: 1, transform: 'translateY(0%)' }}
              exit={{ opacity: 0, transform: 'translateY(100%)' }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              className="pointer-events-auto px-4 py-2.5 rounded-xl bg-[#7EE0A3] text-[#141414] border-[2.5px] border-[#141414] shadow-[4px_4px_0_0_#141414] flex items-center gap-2.5 text-xs font-mono font-bold"
            >
              <div className="w-5 h-5 rounded-md bg-[#141414] text-[#7EE0A3] flex items-center justify-center shrink-0">
                {toast.type === 'success' ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : <Info className="w-3.5 h-3.5" />}
              </div>
              <span>{toast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};
