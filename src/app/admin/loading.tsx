import { adminCard } from "@/components/admin/admin-styles";

export default function AdminLoading() {
  return (
    <div role="status" aria-live="polite" className="space-y-6 motion-safe:animate-pulse">
      <span className="sr-only">Memuat halaman</span>

      {/* Header Skeleton */}
      <div className="space-y-2 border-b border-white/[0.06] pb-4">
        <div className="h-8 w-60 rounded-lg bg-white/[0.04]" />
        <div className="h-4 w-96 max-w-full rounded-md bg-white/[0.04]" />
      </div>

      {/* KPI Cards Skeleton */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={`${adminCard} space-y-3 p-5`}>
            <div className="flex items-center justify-between">
              <div className="h-4 w-24 rounded bg-white/[0.04]" />
              <div className="h-8 w-8 rounded-lg bg-white/[0.04]" />
            </div>
            <div className="h-8 w-20 rounded-md bg-white/[0.04]" />
          </div>
        ))}
      </div>

      {/* Table / Content Skeleton */}
      <div className={`${adminCard} space-y-4 p-6`}>
        <div className="h-6 w-44 rounded-md bg-white/[0.04]" />
        <div className="space-y-3 pt-2">
          {[1, 2, 3, 4].map((row) => (
            <div
              key={row}
              className="flex h-14 items-center justify-between rounded-xl border border-white/[0.06] p-4"
            >
              <div className="h-4 w-52 rounded bg-white/[0.04]" />
              <div className="h-6 w-20 rounded-md bg-white/[0.04]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
