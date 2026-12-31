export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-hidden="true"
      className="min-h-[50vh] w-full bg-white px-6 py-16 md:px-12"
    >
      <div className="mx-auto max-w-5xl space-y-6 animate-pulse">
        <div className="h-4 w-24 rounded-full bg-neutral-200" />
        <div className="h-9 w-2/3 max-w-md rounded-lg bg-neutral-200" />
        <div className="grid grid-cols-1 gap-5 pt-4 md:grid-cols-2">
          <div className="h-36 rounded-xl border border-neutral-100 bg-neutral-100" />
          <div className="h-36 rounded-xl border border-neutral-100 bg-neutral-100" />
          <div className="h-36 rounded-xl border border-neutral-100 bg-neutral-100" />
          <div className="h-36 rounded-xl border border-neutral-100 bg-neutral-100" />
        </div>
      </div>
    </div>
  );
}
