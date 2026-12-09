import { FinanceBrand } from "./finance-brand";

const views = [
  { label: "Dashboard", symbol: "◫" },
  { label: "Expenses", symbol: "≡" },
] as const;

export type WorkspaceView = (typeof views)[number]["label"];

type WorkspaceHeaderProps = {
  saving: boolean;
  onSignOut: () => void;
};

export function WorkspaceHeader({ saving, onSignOut }: WorkspaceHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-4 px-4 py-5 sm:px-7 lg:px-9 lg:py-7">
      <FinanceBrand />
      <button
        type="button"
        className="cursor-pointer rounded-full border border-white bg-white/75 px-4 py-2 text-sm font-semibold text-plum transition hover:bg-violet-100 focus-visible:outline-2 focus-visible:outline-violet-700 disabled:opacity-50"
        disabled={saving}
        onClick={onSignOut}
      >
        Sign out{" "}
        <span aria-hidden="true" className="ml-1 text-violet-700">
          ↗
        </span>
      </button>
    </header>
  );
}

type WorkspaceNavigationProps = {
  view: WorkspaceView;
  onViewChange: (view: WorkspaceView) => void;
};

export function WorkspaceNavigation({ view, onViewChange }: WorkspaceNavigationProps) {
  return (
    <nav aria-label="Workspace" className="flex gap-2 lg:flex-col">
      {views.map(({ label, symbol }) => (
        <button
          key={label}
          type="button"
          aria-current={view === label ? "page" : undefined}
          onClick={() => onViewChange(label)}
          className={`flex cursor-pointer items-center gap-2 rounded-2xl px-3 py-2 text-left text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-violet-700 lg:w-full ${
            view === label
              ? "bg-white text-violet-800 shadow-sm"
              : "text-muted-plum hover:bg-white/60"
          }`}
        >
          <span
            aria-hidden="true"
            className="grid size-7 place-items-center rounded-full bg-violet-100 text-lg leading-none text-violet-800"
          >
            {symbol}
          </span>
          {label}
        </button>
      ))}
    </nav>
  );
}
