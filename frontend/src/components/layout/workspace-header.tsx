import { ArrowUpRight, ChevronsLeft, LayoutGrid, ReceiptText } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

import { FinanceBrand } from "./finance-brand";

const views = [
  { label: "Dashboard", icon: LayoutGrid },
  { label: "Expenses", icon: ReceiptText },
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
      <Button
        data-glass="control"
        type="button"
        variant="outline"
        size="sm"
        disabled={saving}
        onClick={onSignOut}
      >
        Sign out <ArrowUpRight size={15} aria-hidden="true" className="text-violet-700" />
      </Button>
    </header>
  );
}

type WorkspaceNavigationProps = {
  view: WorkspaceView;
  onViewChange: (view: WorkspaceView) => void;
};

export function WorkspaceNavigation({ view, onViewChange }: WorkspaceNavigationProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <nav
      aria-label="Workspace"
      className={`flex flex-wrap items-start gap-2 lg:flex-col lg:pt-2 ${expanded ? "lg:w-36" : ""}`}
    >
      {views.map(({ label, icon: Icon }) => (
        <button
          data-glass="control"
          key={label}
          type="button"
          aria-current={view === label ? "page" : undefined}
          aria-label={label}
          title={expanded ? undefined : label}
          onClick={() => {
            setExpanded(true);
            onViewChange(label);
          }}
          className={`flex cursor-pointer items-center gap-2 rounded-2xl px-3 py-2 text-left text-sm font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-violet-700 lg:w-full ${
            view === label
              ? "bg-white text-violet-800 shadow-sm"
              : "text-muted-plum hover:bg-white/60"
          }`}
        >
          <span
            aria-hidden="true"
            className="grid size-7 place-items-center rounded-full bg-violet-100/80 text-lg leading-none text-violet-800"
          >
            <Icon size={16} />
          </span>
          {expanded && <span>{label}</span>}
        </button>
      ))}
      {expanded && (
        <Button
          variant="ghost"
          size="icon"
          type="button"
          aria-label="Collapse navigation"
          title="Collapse navigation"
          onClick={(event) => {
            event.currentTarget.parentElement
              ?.querySelector<HTMLButtonElement>('[aria-current="page"]')
              ?.focus();
            setExpanded(false);
          }}
          className="rounded-2xl text-violet-800"
        >
          <ChevronsLeft aria-hidden="true" size={18} />
        </Button>
      )}
    </nav>
  );
}
