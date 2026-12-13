import { Contact } from "@/components/contact";
import { ProjectCard } from "@/components/project-card";
import { PublicationAccordion } from "@/components/publication-accordion";
import { ResumeCard } from "@/components/resume-card";
import { Skills } from "@/components/skills";
import { DATA } from "@/data/resume";
import { getSortedPostsData } from "@/utils/gatherPosts";
import { PostCard } from "@/components/post-card";
import { Accordion, Avatar } from "@heroui/react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import Markdown from "react-markdown";
import Link from "next/link";

export default function Page() {
  const posts = getSortedPostsData(3);

  return (
    <main className="portfolio space-y-12 sm:space-y-16">
      <section>
        <h2 id="tc-about" className="sr-only">
          About
        </h2>
        <div className="mb-7 flex items-center gap-3 border-b border-separator pb-5 font-semibold tracking-tight lg:hidden">
          <Avatar>
            <Avatar.Image src={DATA.avatarUrl} alt="" />
            <Avatar.Fallback>{DATA.initials}</Avatar.Fallback>
          </Avatar>
          {DATA.name}
        </div>
        <p className="text-sm font-medium text-muted sm:text-base">
          {DATA.hero.eyebrow}
        </p>
        <h1 className="mt-4 max-w-[790px] text-balance text-[clamp(2.45rem,5vw,4.25rem)] leading-[1.055] font-semibold tracking-[-0.055em]">
          {DATA.hero.headline}
        </h1>
        <div className="mt-4 max-w-[680px] space-y-3 text-pretty leading-relaxed text-muted sm:text-lg">
        <Markdown
          components={{
            strong: ({ children }) => (
              <strong className="font-medium text-foreground">{children}</strong>
            ),
          }}
        >
          {DATA.hero.paragraphs.join("\n\n")}
        </Markdown>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-medium sm:gap-7">
          <a
            href="#tc-contact"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-3 text-accent-foreground hover:bg-accent-hover"
          >
            Get in touch <ArrowUpRight className="size-4" />
          </a>
          {[DATA.contact.social.GitHub, DATA.contact.social.LinkedIn].map(
            ({ name, url }) => (
              <a
                key={name}
                href={url}
                className="inline-flex items-center gap-1 hover:underline"
              >
                {name}
                <ArrowUpRight className="size-4" />
              </a>
            ),
          )}
        </div>
      </section>

      <section className="space-y-6">
        <h2 id="tc-projects">Things I’ve built</h2>
        <div className="grid gap-9 sm:grid-cols-2 sm:gap-6">
          {DATA.projects.slice(0, 2).map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
        <Accordion className="project-accordion">
          <Accordion.Item id="more-projects">
            <Accordion.Heading>
              <Accordion.Trigger className="py-4 font-medium">
                More things I’ve built <Accordion.Indicator />
              </Accordion.Trigger>
            </Accordion.Heading>
            <Accordion.Panel>
              <Accordion.Body className="grid gap-8 py-5 sm:grid-cols-2">
                {DATA.projects.slice(2).map((project) => (
                  <ProjectCard key={project.title} {...project} />
                ))}
              </Accordion.Body>
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion>
      </section>

      <section className="space-y-3">
        <h2 id="tc-work">Experience</h2>
        <Accordion allowsMultipleExpanded>
          {DATA.work.map((work) => (
            <ResumeCard
              key={work.company}
              logoUrl={work.logoUrl}
              title={work.company}
              subtitle={work.title}
              href={work.href}
              badges={work.badges}
              period={`${work.start} – ${work.end}`}
              description={work.description}
            />
          ))}
        </Accordion>
      </section>

      <section className="space-y-3">
        <h2 id="tc-education">Education</h2>
        <div className="education-entries">
          {DATA.education.map((entry) => (
            <article key={entry.degree} className="pb-5 last:pb-0">
              <Accordion>
                <ResumeCard
                  href={entry.href}
                  logoUrl={entry.logoUrl}
                  title={entry.school}
                  subtitle={entry.degree}
                  description={entry.description}
                  period={`${entry.start} – ${entry.end}`}
                />
              </Accordion>
              <div className="empty:hidden sm:pl-16">
                {!!entry.manuscripts?.length && (
                  <PublicationAccordion
                    heading="Manuscripts in preparation"
                    publications={entry.manuscripts}
                  />
                )}
                {!!entry.publications?.length && (
                  <PublicationAccordion publications={entry.publications} />
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 id="tc-blog">Writing</h2>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm hover:underline"
          >
            All posts <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {posts.map(({ id, title, date, coverImage, project, part }) => (
            <PostCard
              key={id}
              id={id}
              title={title}
              date={date}
              coverImage={coverImage}
              project={project}
              part={part}
            />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 id="tc-skills">What I build with</h2>
        <Skills />
      </section>
      <Contact email={DATA.contact.email} />
    </main>
  );
}
