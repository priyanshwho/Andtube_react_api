import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

interface ErrorBoundaryProps {
  error: string | null;
  onRetry: () => void;
}

export const ErrorState = ({ error, onRetry }: ErrorBoundaryProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4"
    >
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-full blur-3xl" />
            <AlertCircle className="w-16 h-16 text-red-500 relative" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white mb-3">Oops! Something went wrong</h2>
        <p className="text-slate-400 mb-6">{error || 'Failed to load videos. Please try again.'}</p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRetry}
          className="px-8 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-red-500/30 transition-all"
        >
          Try Again
        </motion.button>
      </div>
    </motion.div>
  );
};
