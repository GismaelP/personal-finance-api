const views = ["Dashboard", "Expenses"] as const;
export type WorkspaceView = (typeof views)[number];

type WorkspaceHeaderProps = {
  view: WorkspaceView;
  saving: boolean;
  onViewChange: (view: WorkspaceView) => void;
  onSignOut: () => void;
};

export function WorkspaceHeader({ view, saving, onViewChange, onSignOut }: WorkspaceHeaderProps) {
  return (
    <header className="bg-indigo-950 text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4 sm:px-8">
        <span className="font-bold tracking-tight">Personal Finance</span>
        <nav aria-label="Workspace" className="order-last flex w-full gap-1 sm:order-0 sm:w-auto">
          {views.map((tab) => (
            <button
              key={tab}
              aria-current={view === tab ? "page" : undefined}
              onClick={() => onViewChange(tab)}
              className={`rounded-lg px-3 py-2 text-sm font-medium hover:bg-white/10 ${
                view === tab ? "bg-white/15 text-white" : "text-indigo-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
        <button
          className="ml-auto text-sm font-medium text-indigo-100 hover:text-white disabled:opacity-50"
          disabled={saving}
          onClick={onSignOut}
        >
          Sign out
        </button>
      </div>
    </header>
  );
}
