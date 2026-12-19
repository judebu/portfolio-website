import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { CopyEmailButton } from "@/components/copy-email-button";
import { BlurFade } from "@/components/magicui/blur-fade";
import { ArrowUpRight, ExternalLink, innerPage, lead, outlineButton, pageTitle } from "@/components/ui";
import { pageMetadata, profiles } from "@/content/site";

export const metadata = pageMetadata("Contact", "Contact Jude Hosmer about software engineering roles, internships, and collaborations.", "/contact");

export default function ContactPage() {
  return (
    <main id="main-content" tabIndex={-1} className={`${innerPage} grid items-start gap-[clamp(24px,5vw,72px)] wide:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]`}>
      <BlurFade>
        <h1 className={`mb-4 ${pageTitle}`}>Contact Me</h1>
        <p className={lead}>Feel free to reach out for opportunities or collaborations.</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <CopyEmailButton showEmail variant="outline" className="min-h-11 rounded-control border-line bg-transparent px-4 text-[13px] font-semibold hover:border-accent" />
          <ExternalLink href={profiles.linkedIn} className={`${outlineButton} group`}>
            <Image src="/images/linkedin-svgrepo-com.svg" alt="" width={18} height={18} className="transition-transform duration-150 group-hover:scale-110 motion-reduce:transition-none" />
            <span>LinkedIn</span>
            <span className="inline-flex transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">
              <ArrowUpRight />
            </span>
          </ExternalLink>
          <ExternalLink href={profiles.gitHub} className={`${outlineButton} group`}>
            <Image src="/images/github-mark.svg" alt="" width={18} height={18} className="object-contain transition-transform duration-150 group-hover:scale-110 dark:invert motion-reduce:transition-none" />
            <span>GitHub</span>
            <span className="inline-flex transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">
              <ArrowUpRight />
            </span>
          </ExternalLink>
        </div>
      </BlurFade>
      <BlurFade delay={0.08}>
        <ContactForm />
      </BlurFade>
    </main>
  );
}
