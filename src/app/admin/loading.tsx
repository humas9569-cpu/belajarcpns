export default function AdminLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header Skeleton */}
      <div className="space-y-2 pb-4 border-b border-slate-200">
        <div className="h-8 w-60 bg-slate-200 rounded-lg" />
        <div className="h-4 w-96 max-w-full bg-slate-100 rounded-md" />
      </div>

      {/* KPI Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="p-5 rounded-2xl border border-slate-200/80 bg-white shadow-subtle space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="h-4 w-24 bg-slate-100 rounded" />
              <div className="h-8 w-8 bg-slate-100 rounded-lg" />
            </div>
            <div className="h-8 w-20 bg-slate-200 rounded-md" />
          </div>
        ))}
      </div>

      {/* Table / Content Skeleton */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-subtle space-y-4">
        <div className="h-6 w-44 bg-slate-200 rounded-md" />
        <div className="space-y-3 pt-2">
          {[1, 2, 3, 4].map((row) => (
            <div
              key={row}
              className="h-14 rounded-xl border border-slate-100 bg-slate-50/60 p-4 flex items-center justify-between"
            >
              <div className="h-4 w-52 bg-slate-200 rounded" />
              <div className="h-6 w-20 bg-slate-200 rounded-md" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
