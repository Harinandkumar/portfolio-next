import type { ReactNode } from "react";

import { HeroCtas } from "./hero-ctas";
import { FadeIn, ScaleUnblur } from "@/components/ui/motion-primitives";
import { DottedPattern } from "@/components/ui/dotted-pattern";

export function Hero(): ReactNode {
  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 pt-44 pb-24 sm:px-10 sm:pt-56 sm:pb-32">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-8">
          <FadeIn className="flex flex-col gap-4">
            <p className="text-foreground text-[20px] leading-tight font-medium tracking-tight">
              Hey
              <span aria-hidden="true" className="mx-0.5">
                👋
              </span>
              , I&rsquo;m Harinand
            </p>

            <h1 className="text-foreground text-[2.5rem] leading-[1.05] font-medium tracking-tight lg:text-[3.65rem]">
              <span className="block whitespace-nowrap">Full-stack developer</span>
              <span className="block whitespace-nowrap">&amp; problem solver</span>
            </h1>

            <p className="text-foreground/65 max-w-[34ch] text-[22px] leading-[1.4] tracking-tight">
              B.Tech CSE (Cyber Security) student building web products that
              ship, and then stay up.
            </p>

            <HeroCtas />
          </FadeIn>

          <ScaleUnblur className="flex justify-stretch md:justify-end">
            <div className="border-foreground/8 bg-background relative aspect-square w-full overflow-hidden rounded-4xl border p-1.5 shadow-sm md:max-w-105">
              <div className="relative flex h-full w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-[1.6rem]">
                <DottedPattern className="absolute inset-0 opacity-60" />
                <span className="text-foreground relative text-[5.5rem] leading-none font-semibold tracking-tight sm:text-[6.5rem]">
                  HK
                </span>
                <span className="text-foreground/55 relative text-[13px] tracking-tight">
                  Harinand Kumar &middot; Bhagalpur, India
                </span>
              </div>
            </div>
          </ScaleUnblur>
        </div>
      </div>
    </section>
  );
}
