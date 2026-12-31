export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-hidden="true"
      className="min-h-[50vh] w-full bg-white px-6 py-16 md:px-12"
    >
      <div className="mx-auto max-w-5xl space-y-6 animate-pulse">
        <div className="h-4 w-28 rounded-full bg-neutral-200" />
        <div className="h-10 w-3/4 max-w-xl rounded-lg bg-neutral-200" />
        <div className="h-5 w-2/3 max-w-lg rounded-md bg-neutral-100" />
        <div className="grid grid-cols-1 gap-4 pt-6 sm:grid-cols-3">
          <div className="h-28 rounded-xl border border-neutral-100 bg-neutral-100" />
          <div className="h-28 rounded-xl border border-neutral-100 bg-neutral-100" />
          <div className="h-28 rounded-xl border border-neutral-100 bg-neutral-100" />
        </div>
      </div>
    </div>
  );
}
