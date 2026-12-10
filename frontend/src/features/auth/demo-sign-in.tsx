import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import { FinanceBrand } from "@/components/layout/finance-brand";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function DemoSignIn({ onSignIn }: { onSignIn: () => void }) {
  return (
    <main className="finance-canvas grid min-h-dvh place-items-center px-4 py-7 sm:p-9">
      <Card className="grid w-full max-w-5xl gap-0 overflow-hidden rounded-[2rem] border border-white bg-white/85 p-2 shadow-[0_24px_90px_rgba(55,30,92,0.14)] md:grid-cols-[1fr_1fr]">
        <section className="flex min-h-105 flex-col px-6 py-7 sm:px-12 sm:py-10 md:min-h-136">
          <FinanceBrand />
          <div className="my-auto max-w-sm py-10">
            <h1 className="text-5xl font-semibold tracking-[-0.065em] sm:text-6xl">Sign in</h1>
            <p className="mt-4 mb-8 text-base leading-7 text-muted-plum">
              Open the demo workspace to see your spending and record an expense.
            </p>
            <Button
              className="flex w-full items-center justify-between"
              type="button"
              onClick={onSignIn}
            >
              Sign in to demo <ArrowUpRight aria-hidden="true" size={18} />
            </Button>
          </div>
        </section>
        <div className="relative min-h-44 overflow-hidden rounded-[1.5rem] bg-violet-300 md:min-h-0">
          <Image
            src="/violet-ridgeline.webp"
            alt=""
            fill
            loading="eager"
            sizes="(min-width: 1100px) 504px, (min-width: 768px) 48vw, 95vw"
            className="object-cover object-center"
          />
        </div>
      </Card>
    </main>
  );
}
