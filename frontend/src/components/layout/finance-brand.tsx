export function FinanceBrand() {
  return (
    <div className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center rounded-xl bg-violet-700 shadow-sm"
      >
        <span className="flex h-4 items-end gap-0.5">
          <span className="h-2 w-0.5 rounded-full bg-violet-200" />
          <span className="h-3 w-0.5 rounded-full bg-violet-200" />
          <span className="h-4 w-0.5 rounded-full bg-white" />
        </span>
      </span>
      <span className="text-sm font-bold tracking-tight sm:text-base">Personal Finance</span>
    </div>
  );
}
