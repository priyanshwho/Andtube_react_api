import { motion } from 'framer-motion';

export const ShimmerLoader = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl overflow-hidden shadow-lg"
        >
          {/* Thumbnail skeleton */}
          <div className="w-full aspect-video bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700" />

          {/* Content skeleton */}
          <div className="p-4 space-y-3">
            <div className="h-4 bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700 rounded-lg w-3/4" />
            <div className="h-3 bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700 rounded-lg w-1/2" />
            <div className="flex gap-2 pt-2">
              <div className="h-3 bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700 rounded-lg flex-1" />
              <div className="h-3 bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700 rounded-lg w-16" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
