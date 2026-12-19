import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { navigation, profiles, siteName } from "@/content/site";
import { CopyEmailButton } from "./copy-email-button";
import { ExternalLink, shell } from "./ui";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className={`${shell} py-10`}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1.5">
            <Link
              href="/"
              aria-label={`jh, ${siteName} home`}
              className="inline-flex w-fit items-baseline gap-2.5 text-ink transition-colors hover:text-accent motion-reduce:transition-none"
            >
              <span className="text-[20px] leading-none font-extrabold tracking-[-.05em]">
                jh<span aria-hidden="true" className="text-accent">.</span>
              </span>
              <span className="text-[14px] font-semibold tracking-[-.01em]">{siteName}</span>
            </Link>
            <p className="text-[13px] text-muted">
              Computer Science &amp; Economics · Boston University · May 2027
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-muted">
            {navigation.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="transition-colors hover:text-ink motion-reduce:transition-none"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <CopyEmailButton
              showEmail
              variant="inline"
              className="text-[13px] text-muted hover:text-ink"
            />
            <ExternalLink
              href={profiles.gitHub}
              className="group inline-flex items-center gap-1 transition-colors hover:text-ink motion-reduce:transition-none"
            >
              <span>GitHub</span>
              <ArrowUpRightIcon
                className="size-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </ExternalLink>
            <ExternalLink
              href={profiles.linkedIn}
              className="group inline-flex items-center gap-1 transition-colors hover:text-ink motion-reduce:transition-none"
            >
              <span>LinkedIn</span>
              <ArrowUpRightIcon
                className="size-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </ExternalLink>
          </div>

          <p className="hidden font-mono text-[11px] text-muted sm:inline">
            Press ⌘K to navigate
          </p>
        </div>
      </div>
    </footer>
  );
}
