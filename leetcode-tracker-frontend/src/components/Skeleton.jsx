function SkeletonBlock({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-lg bg-zinc-800/80 ${className}`}
    />
  );
}

export function DashboardSkeleton() {
  return (
    <div role="status" aria-label="Loading dashboard" className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="rounded-xl border border-zinc-800 bg-[#151515] p-5 space-y-5">
            <div className="flex items-center justify-between">
              <SkeletonBlock className="h-4 w-24" />
              <SkeletonBlock className="h-10 w-10 rounded-lg" />
            </div>
            <SkeletonBlock className="h-9 w-16" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {[0, 1].map((item) => (
          <div key={item} className="rounded-xl border border-zinc-800 bg-[#151515] p-6">
            <SkeletonBlock className="h-6 w-48 mb-3" />
            <SkeletonBlock className="h-4 w-64 mb-6" />
            <SkeletonBlock className="h-[230px] w-full rounded-lg" />
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-zinc-800 bg-[#151515] p-6">
        <SkeletonBlock className="h-6 w-48 mb-3" />
        <SkeletonBlock className="h-4 w-64 mb-6" />
        <div className="space-y-5">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="flex items-center gap-4">
              <SkeletonBlock className="h-4 w-24" />
              <SkeletonBlock className="h-5 flex-1" />
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading dashboard data...</span>
    </div>
  );
}

export function QuestionTableSkeleton() {
  return (
    <div role="status" aria-label="Loading questions" className="animate-pulse">
      <div className="grid grid-cols-4 gap-4 bg-zinc-900 px-4 py-4">
        {["w-24", "w-20", "w-20", "w-20"].map((width, index) => (
          <SkeletonBlock key={index} className={`h-4 ${width}`} />
        ))}
      </div>
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="grid grid-cols-4 gap-4 items-center border-t border-zinc-800 px-4 py-5">
          <SkeletonBlock className="h-4 w-3/4" />
          <SkeletonBlock className="h-5 w-16 rounded-full" />
          <SkeletonBlock className="h-4 w-20" />
          <div className="flex gap-2">
            <SkeletonBlock className="h-9 w-9" />
            <SkeletonBlock className="h-9 w-20" />
            <SkeletonBlock className="h-9 w-9" />
          </div>
        </div>
      ))}
      <span className="sr-only">Loading questions...</span>
    </div>
  );
}

export function NotesPageSkeleton() {
  return (
    <div role="status" aria-label="Loading notes" className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[0, 1, 2].map((item) => (
          <div key={item} className="rounded-xl border border-zinc-800 bg-[#151515] p-5 space-y-4">
            <SkeletonBlock className="h-4 w-28" />
            <SkeletonBlock className="h-9 w-16" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="rounded-xl border border-zinc-800 bg-[#151515] p-5 space-y-4">
            <div className="flex justify-between gap-4">
              <div className="flex-1 space-y-3">
                <SkeletonBlock className="h-5 w-3/4" />
                <div className="flex gap-2">
                  <SkeletonBlock className="h-6 w-16 rounded-full" />
                  <SkeletonBlock className="h-6 w-20 rounded-full" />
                </div>
              </div>
              <SkeletonBlock className="h-6 w-6" />
            </div>
            <div className="space-y-2">
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-2/3" />
            </div>
            <div className="flex justify-between border-t border-zinc-800 pt-4">
              <SkeletonBlock className="h-4 w-20" />
              <SkeletonBlock className="h-4 w-16" />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">Loading notes...</span>
    </div>
  );
}

export default SkeletonBlock;
