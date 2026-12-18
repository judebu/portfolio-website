import { SkillsFilter } from "@/components/skills-filter";
import { innerPage, pageTitle, sectionTitle } from "@/components/ui";
import { education, experience } from "@/content/experience";
import { pageMetadata } from "@/content/site";

export const metadata = pageMetadata("Experience", "Jude Hosmer’s software engineering experience, Boston University education, and technical skills.", "/experience");

const timelineRow = "grid gap-[clamp(16px,4vw,56px)] border-t border-line py-6 nav:grid-cols-[minmax(190px,1fr)_minmax(0,2fr)]";
const timelineTitle = "text-[19px] leading-[1.35] font-semibold tracking-[-.025em]";
const timelineSubtitle = "mt-1 text-[14px] font-medium text-accent";
const timelineDate = "mt-2 text-[13px] text-muted tabular-nums";
const timelineDescription = "max-w-[68ch] text-[15px] text-muted";

export default function ExperiencePage() {
  return (
    <main id="main-content" tabIndex={-1} className={innerPage}>
      <div className="mb-14 grid gap-10">
        <section aria-labelledby="experience-heading">
          <h1 id="experience-heading" className={`mb-7 ${pageTitle}`}>Experience</h1>
          <ol role="list" className="border-b border-line">
            {experience.map(({ title, organization, start, end, highlights }) => (
              <li key={organization} className={timelineRow}>
                <div>
                  <h2 className={timelineTitle}>{title}</h2>
                  <p className={timelineSubtitle}>{organization}</p>
                  <p className={timelineDate}><time dateTime={start.date}>{start.label}</time> – <time dateTime={end.date}>{end.label}</time></p>
                </div>
                <ul className={`${timelineDescription} list-disc space-y-2 ps-[18px] marker:text-accent`}>
                  {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </section>
        <section aria-labelledby="education-heading">
          <h2 id="education-heading" className={`mb-4 ${sectionTitle}`}>Education</h2>
          <div className={`${timelineRow} border-b`}>
            <div>
              <h3 className={timelineTitle}>{education.school}</h3>
              <p className={timelineSubtitle}>{education.degree}</p>
              <p className={timelineDate}>{education.location} · <time dateTime={education.graduation.date}>{education.graduation.label}</time></p>
            </div>
            <div className={timelineDescription}>
              <p className="font-semibold text-ink">Relevant coursework</p>
              <ul role="list">
                {education.coursework.map((course, index) => (
                  <li key={course} className="inline">
                    {course}
                    {index < education.coursework.length - 1 && (
                      <>{"\u00a0"}<span aria-hidden="true" className="px-0.5 text-accent">•</span>{" "}</>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
      <section aria-labelledby="skills">
        <h2 id="skills" className={`mb-7 ${sectionTitle}`}>General Skills</h2>
        <SkillsFilter />
      </section>
    </main>
  );
}
