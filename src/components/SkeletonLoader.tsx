export default function SkeletonLoader() {
  return (
    <div className="flex flex-col gap-3">
      <div className="aspect-video rounded-xl bg-zinc-800/50 animate-pulse border border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
      </div>
      <div className="flex gap-3 px-1">
        <div className="w-9 h-9 rounded-full bg-zinc-800/50 animate-pulse flex-shrink-0"></div>
        <div className="flex flex-col gap-2 w-full mt-1">
          <div className="h-4 bg-zinc-800/50 rounded w-11/12 animate-pulse"></div>
          <div className="h-4 bg-zinc-800/50 rounded w-3/4 animate-pulse"></div>
          <div className="h-3 bg-zinc-800/50 rounded w-1/2 mt-1 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
