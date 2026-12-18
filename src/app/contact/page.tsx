import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { ArrowUpRight, ExternalLink, innerPage, lead, outlineButton, pageTitle } from "@/components/ui";
import { pageMetadata, profiles } from "@/content/site";

export const metadata = pageMetadata("Contact", "Contact Jude Hosmer about software engineering roles, internships, and collaborations.", "/contact");

export default function ContactPage() {
  return (
    <main id="main-content" tabIndex={-1} className={`${innerPage} grid items-start gap-[clamp(24px,5vw,72px)] wide:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]`}>
      <div>
        <h1 className={`mb-4 ${pageTitle}`}>Contact Me</h1>
        <p className={lead}>Feel free to reach out for opportunities or collaborations.</p>
        <ExternalLink href={profiles.linkedIn} className={`${outlineButton} mt-6`}>
          <Image src="/images/linkedin-svgrepo-com.svg" alt="" width={18} height={18} />
          Find me on LinkedIn
          <ArrowUpRight />
        </ExternalLink>
      </div>
      <ContactForm />
    </main>
  );
}
