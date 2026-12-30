import { Education } from "@/components/about/education";
import { Experience } from "@/components/about/experience";
import { PolaroidStrip } from "@/components/about/polaroid-strip";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { Reveal } from "@/components/ui/reveal";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "About",
  description: "About me, background, and how to get in touch.",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-312 pt-40 sm:pt-56">
        <PolaroidStrip />
      </section>

      <section className="mx-auto w-full max-w-160 px-6 pt-20 pb-16 sm:px-10 sm:pt-28 sm:pb-24">
        <Reveal delay={0.15}>
          <div className="border-foreground/5 bg-foreground/1.5 dark:bg-foreground/3 rounded-4xl border p-8 sm:p-12">
            <h1 className="text-foreground font-serif text-[1.75rem] font-medium tracking-tight sm:text-[2rem]">
              Hello! I&rsquo;m{" "}
              <span className="border-foreground/30 border-b pb-0.5">
                Harinand Kumar
              </span>
              .
            </h1>
            <div className="text-foreground/75 mt-8 space-y-6 text-[17px] leading-[1.7] tracking-tight sm:text-[18px]">
              <p>
                A{" "}
                <strong className="text-foreground font-semibold">
                  full-stack web developer
                </strong>{" "}
                from Bhagalpur, Bihar, finishing a B.Tech in{" "}
                <strong className="text-foreground font-semibold">
                  Computer Science (Cyber Security)
                </strong>
                . I write Python and JavaScript, and I like shipping the whole
                thing: database, auth, payments, deploy.
              </p>
              <p>
                I learn by building products people actually use: a mock-test
                platform students sit real tests on, a wish-card site that takes
                payments, an exam platform for the coding club I co-founded.
                That is where the lessons stick, in{" "}
                <strong className="text-foreground font-semibold">
                  auth, payments, cold starts and the error page nobody plans
                  for
                </strong>
                .
              </p>
              <p>
                Django is home base, and I have shipped Node and Express
                services too, with{" "}
                <strong className="text-foreground font-semibold">
                  React on the front
                </strong>
                . I am graduating in 2026 and looking for a team where I can
                build and ship every week.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-[40rem] px-6 pb-20 sm:px-10 sm:pb-28">
        <div className="flex flex-col gap-10">
          <Reveal delay={0}>
            <Experience />
          </Reveal>
          <Reveal delay={0.05}>
            <Education />
          </Reveal>
          <Reveal delay={0.1}>
            <Skills />
          </Reveal>
          <Reveal delay={0.15}>
            <Stack />
          </Reveal>
        </div>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
