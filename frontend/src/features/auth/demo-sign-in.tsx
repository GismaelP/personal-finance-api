import { Button } from "@/components/ui/button";

export function DemoSignIn({ onSignIn }: { onSignIn: () => void }) {
  return (
    <main className="grid min-h-screen items-center justify-items-center px-5 py-12 bg-indigo-950">
      <section className="w-full max-w-md p-8 rounded-3xl bg-white shadow-xl sm:p-10">
        <p className="mb-7 text-sm font-bold tracking-wide text-indigo-700">Personal Finance</p>
        <h1 className="text-3xl font-bold tracking-tight">Sign in</h1>
        <p className="mt-3 mb-7 text-sm leading-6 text-slate-600">
          Use the shared demo workspace to explore your dashboard and record expenses.
        </p>
        <Button className="w-full" onClick={onSignIn}>
          Sign in to demo
        </Button>
      </section>
    </main>
  );
}
