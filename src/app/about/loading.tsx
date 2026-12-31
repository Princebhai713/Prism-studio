export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-hidden="true"
      className="min-h-[50vh] w-full bg-white px-6 py-16 md:px-12"
    >
      <div className="mx-auto max-w-4xl space-y-6 animate-pulse">
        <div className="h-4 w-20 rounded-full bg-neutral-200" />
        <div className="h-9 w-2/3 max-w-md rounded-lg bg-neutral-200" />
        <div className="space-y-3 pt-2">
          <div className="h-4 w-full rounded bg-neutral-100" />
          <div className="h-4 w-11/12 rounded bg-neutral-100" />
          <div className="h-4 w-4/5 rounded bg-neutral-100" />
        </div>
        <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-3">
          <div className="h-24 rounded-xl border border-neutral-100 bg-neutral-100" />
          <div className="h-24 rounded-xl border border-neutral-100 bg-neutral-100" />
          <div className="h-24 rounded-xl border border-neutral-100 bg-neutral-100" />
        </div>
      </div>
    </div>
  );
}
