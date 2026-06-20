import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info as InfoIcon } from 'lucide-react';
import { useNotificationStore, type Toast as ToastType } from '../../features/notifications/store';

export default function ToastContainer() {
  const { toasts, removeToast } = useNotificationStore();

  return (
    <div className="fixed top-24 right-4 z-50 flex flex-col space-y-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastCard key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
        ))}
      </AnimatePresence>
    </div>
  );
}

interface ToastCardProps {
  toast: ToastType;
  onClose: () => void;
}

function ToastCard({ toast, onClose }: ToastCardProps) {
  const icons = {
    success: <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />,
    info: <InfoIcon className="w-5 h-5 text-amber-600 shrink-0" />,
  };

  const borderColors = {
    success: 'border-emerald-500/30',
    error: 'border-rose-500/30',
    info: 'border-amber-500/30',
  };

  const bgColors = {
    success: 'bg-emerald-50/95',
    error: 'bg-rose-50/95',
    info: 'bg-amber-50/95',
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 100, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 100, scale: 0.95, transition: { duration: 0.2 } }}
      className={`pointer-events-auto p-4 rounded-xl border luxury-shadow flex items-start space-x-3 text-chocolate overflow-hidden ${bgColors[toast.type]} ${borderColors[toast.type]} backdrop-blur-sm`}
    >
      {icons[toast.type]}
      <div className="flex-1 text-sm font-medium leading-5">{toast.message}</div>
      <button
        onClick={onClose}
        className="text-chocolate/40 hover:text-chocolate hover:bg-chocolate/5 p-1 rounded-lg transition-colors duration-150 shrink-0"
        aria-label="Close"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
