import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="mizaj-loading-shell" aria-label="Loading page">
      <div className="mizaj-loading-grid" aria-hidden="true">
        {[0, 1, 2].map((item) => (
          <div key={item}>
            <Skeleton className="h-[320px] w-full" />
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    </main>
  );
}
