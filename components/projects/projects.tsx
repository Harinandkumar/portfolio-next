import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Compass,
  Layers,
  LineChart,
  Sparkles,
  Wand2,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/ui/motion-primitives";
import { Magnetic } from "@/components/ui/magnetic";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/projects/tilt-card";

/**
 * Project imagery below is mockup-only. All visuals are sourced from
 * Dribbble and credit belongs to the original creators on dribbble.com.
 * Replace these with your own work before shipping.
 */

type Project = {
  id: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  imageClass: string;
  image: string;
  imageAlt: string;
};

const PROJECTS: Project[] = [
  {
    id: "feedbackx",
    href: "https://feedbackx-2bx4.onrender.com",
    icon: Sparkles,
    iconLabel: "FeedBackX",
    title: "AI feedback and complaint management for teams.",
    description:
      "Customers submit and track complaints with a unique ID; the admin side reads sentiment, priority and reply drafts from Gemini, with a rule-based fallback when the API is quiet.",
    meta: "Django · PostgreSQL · Gemini API",
    imageClass: "aspect-[16/10]",
    image: "/projects/feedbackx.png",
    imageAlt: "FeedBackX homepage",
  },
  {
    id: "hariprep",
    href: "https://hariprep.onrender.com",
    icon: Compass,
    iconLabel: "HariPrep",
    title: "Multi-exam mock tests, in each exam's real UI.",
    description:
      "Previous-year papers, an answer-key checker, leaderboards, weak-topic practice and daily current affairs, with a Hindi toggle. Also packaged as an Android app.",
    meta: "Django · PostgreSQL · Android",
    imageClass: "aspect-[16/10]",
    image: "/projects/hariprep.png",
    imageAlt: "HariPrep homepage",
  },
  {
    id: "customwishcards",
    href: "https://customwishcards.onrender.com",
    icon: Wand2,
    iconLabel: "CustomWishCards",
    title: "Personalised wish cards people send and unlock.",
    description:
      "Free wishes, password-protected letters, paid add-ons and a proposal-letter product, with Razorpay payments, Cloudinary uploads and an admin panel.",
    meta: "Node · Express · MongoDB · Razorpay",
    imageClass: "aspect-[16/10]",
    image: "/projects/customwishcards.png",
    imageAlt: "CustomWishCards homepage",
  },
  {
    id: "devpassport",
    href: "https://devpassport.onrender.com",
    icon: Layers,
    iconLabel: "DevPassport",
    title: "Verified proof of work from a public GitHub profile.",
    description:
      "DevPassport builds one page recruiters can actually check, then adds projects, team matching, task boards and mentor reviews on top.",
    meta: "Django · GitHub API · PostgreSQL",
    imageClass: "aspect-[16/10]",
    image: "/projects/devpassport.png",
    imageAlt: "DevPassport homepage",
  },
  {
    id: "c3community",
    href: "https://c3community.netlify.app",
    icon: Bot,
    iconLabel: "C3 Community",
    title: "Website and admin panel for the coding club I co-founded.",
    description:
      "Notices, events, gallery, winners, certificates and members, all editable from an OTP-protected panel.",
    meta: "HTML/CSS/JS · Node · Netlify",
    imageClass: "aspect-[16/10]",
    image: "/projects/c3community.png",
    imageAlt: "Creative Coding Community website",
  },
  {
    id: "c3exam",
    href: "https://c3examplatform.onrender.com",
    icon: LineChart,
    iconLabel: "C3 Exam Platform",
    title: "Timed online exams the club runs live tests on.",
    description:
      "Students take a paper in the browser, results are scored on submit, and the admin side handles papers and responses.",
    meta: "Node · Express · MongoDB",
    imageClass: "aspect-[16/10]",
    image: "/projects/c3exam.png",
    imageAlt: "C3 Exam Platform",
  },
  {
    id: "gymdesk",
    href: "https://gym-desk-8kcu.onrender.com",
    icon: Layers,
    iconLabel: "Gym Desk",
    title: "Members, plans, part payments and dues for a local gym.",
    description:
      "Receipts, expiry alerts and CSV reports, installable as a PWA so it works from the counter phone.",
    meta: "Django · Neon Postgres · PWA",
    imageClass: "aspect-[16/10]",
    image: "/projects/gymdesk.png",
    imageAlt: "Gym Desk",
  },
  {
    id: "tapri",
    href: "https://tapri-nine.onrender.com",
    icon: Wand2,
    iconLabel: "Tapri Nine",
    title: "A scroll-driven chai shop landing page.",
    description:
      "Painted artwork and a video that plays as you move down the page, built as a design experiment with no framework.",
    meta: "HTML/CSS/JS · Scroll motion",
    imageClass: "aspect-[16/10]",
    image: "/projects/tapri.png",
    imageAlt: "Tapri Nine chai shop website",
  },
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible ? PROJECTS.slice(0, 4) : PROJECTS;

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-12 pb-10 text-center sm:pt-20 sm:pb-14">
            <h2 className="text-foreground font-serif text-[2.5rem] leading-[1.05] font-medium tracking-tight md:text-[3rem] lg:text-[3.5rem]">
              My projects
            </h2>
            <p className="text-foreground/65 max-w-[33ch] text-[18px] leading-[1.45] tracking-tight sm:text-[20px]">
              Eight products built end to end and deployed: mock tests, wish
              cards, an exam platform, a gym desk.
            </p>
          </FadeIn>
        ) : null}

        <div className="columns-1 gap-6 md:columns-2 md:gap-7">
          {items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Magnetic>
              <Link
                href="/projects"
                className="border-foreground/8 focus-visible:outline-ring group bg-background text-foreground relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid"
              >
                <span
                  aria-hidden="true"
                  className="bg-foreground/6 absolute inset-0 origin-bottom scale-y-0 rounded-[inherit] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
                />
                <span className="relative">View all projects</span>
                <ArrowRight
                  className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Magnetic>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}): ReactNode {
  const Icon = project.icon;
  return (
    <Reveal
      delay={Math.min(index * 0.05, 0.25)}
      className="mb-6 break-inside-avoid md:mb-7"
    >
      <TiltCard>
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group/project border-foreground/8 bg-background flex translate-y-0 cursor-pointer flex-col gap-4 rounded-3xl border p-3 shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition-[translate,box-shadow,border-color] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--foreground)_14%,transparent)] hover:shadow-[0_10px_20px_-8px_rgb(0_0_0/0.12),0_4px_8px_-4px_rgb(0_0_0/0.08)] sm:p-3.5 dark:shadow-[0_1px_2px_rgb(0_0_0/0.4)] dark:hover:shadow-[0_10px_24px_-8px_rgb(0_0_0/0.6),0_4px_8px_-4px_rgb(0_0_0/0.4)]"
        >
          <header className="flex items-center gap-2.5 px-1 pt-2">
            <span className="border-foreground/10 bg-background inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border">
              <Icon
                className="text-foreground h-3.5 w-3.5"
                aria-hidden="true"
              />
            </span>
            <span className="text-foreground text-sm font-medium tracking-tight">
              {project.iconLabel}
            </span>
            <ArrowUpRight
              className="text-foreground/30 group-hover/project:text-foreground/70 ml-auto h-4 w-4 translate-y-0.5 transition-[translate,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/project:-translate-y-0.5"
              aria-hidden="true"
            />
          </header>

          <div
            className={`ring-foreground/5 bg-foreground/5 relative w-full overflow-hidden rounded-2xl ring-1 ${project.imageClass}`}
          >
            <div className="absolute inset-0 scale-100 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover/project:scale-[1.08]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
                className="object-cover"
                priority={index < 2}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2.5 px-1 pb-1">
            <h3 className="text-foreground text-[20px] leading-[1.2] font-medium tracking-tight sm:text-[22px]">
              {project.title}
            </h3>
            <p className="text-foreground/65 text-[14px] leading-normal tracking-tight sm:text-[15px]">
              {project.description}
            </p>
          </div>

          <p className="text-foreground/50 px-1 pb-2 text-[12px] tracking-tight">
            {project.meta}
          </p>
        </a>
      </TiltCard>
    </Reveal>
  );
}
