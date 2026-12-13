"use client";

import { useEffect, useRef, useState } from "react";
import { DesktopMockup } from "./magicui/desktop-mockup";
import { MobileMockup } from "./magicui/mobile-mockup";
import Markdown from "react-markdown";
import { Button, Card, Chip, Modal } from "@heroui/react";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { track } from "@/utils/analytics";

interface Props {
  title: string;
  date?: string;
  mockups?: { desktop: string; mobile: string };
  href?: string;
  description: string;
  technologies: readonly string[];
  summary?: string;
  /** Backdrop behind the device mockups. */
  artworkBackground?: string;
}

function ProjectArtwork({ title, href, mockups, artworkBackground }: Props) {
  if (!mockups) return null;

  return (
    <div
      className="overflow-hidden rounded-2xl px-[6%] pt-[6%]"
      style={{ backgroundColor: artworkBackground ?? "#e8e4e4" }}
    >
      <div className="relative mr-[6%] mb-[6%] motion-safe:transition-transform motion-safe:group-hover:-translate-y-1">
        <DesktopMockup
          aria-hidden="true"
          url={href ? new URL(href).hostname : title}
          src={mockups.desktop}
          className="block h-auto w-full drop-shadow-md"
        />
        <MobileMockup
          aria-hidden="true"
          src={mockups.mobile}
          className="absolute -right-[8%] -bottom-[4%] h-[86%] w-auto drop-shadow-lg"
        />
      </div>
    </div>
  );
}

function ProjectPreview(props: Props) {
  const { title, description, date, technologies, href } = props;
  const [open, setOpen] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const pie = useRef<HTMLSpanElement>(null);
  // After the dialog closes, the cursor must leave the image before hovering can reopen it.
  const armed = useRef(true);

  useEffect(() => {
    if (!waiting) return;
    const cancel = () => setWaiting(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") cancel();
    };
    window.addEventListener("blur", cancel);
    window.addEventListener("scroll", cancel);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("blur", cancel);
      window.removeEventListener("scroll", cancel);
      window.removeEventListener("keydown", onKey);
    };
  }, [waiting]);

  function changeOpen(next: boolean) {
    setWaiting(false);
    if (!next) armed.current = false;
    setOpen(next);
  }

  return (
    <Modal isOpen={open} onOpenChange={changeOpen}>
      <Button
        aria-label={`Preview ${title}`}
        variant="ghost"
        className="project-preview-trigger"
        onPointerMove={(event: React.PointerEvent<HTMLButtonElement>) => {
          if (event.pointerType !== "mouse" || event.buttons) return;
          // Keep the countdown pinned beside the cursor.
          const box = event.currentTarget.getBoundingClientRect();
          pie.current?.style.setProperty(
            "translate",
            `${event.clientX - box.left}px ${event.clientY - box.top}px`,
          );
          // pointermove only fires on real movement, so a cursor left resting after scrolling won't start it.
          if (open || waiting || !armed.current) return;
          if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setWaiting(true);
          }
        }}
        onPointerLeave={() => {
          armed.current = true;
          setWaiting(false);
        }}
        onPointerDown={() => setWaiting(false)}
      >
        <span
          aria-hidden
          className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-background text-foreground shadow-md"
        >
          <Maximize2 className="size-4" />
        </span>
        <span
          ref={pie}
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 z-10 mt-4 ml-3 grid size-8 place-items-center rounded-full bg-background text-foreground shadow-md data-[hidden=true]:hidden"
          data-hidden={!waiting}
        >
          {waiting && (
            <svg viewBox="0 0 24 24" className="size-5 -rotate-90" fill="none">
              <circle
                cx="12"
                cy="12"
                r="11"
                stroke="currentColor"
                strokeOpacity=".35"
              />
              <circle
                cx="12"
                cy="12"
                r="5"
                stroke="currentColor"
                strokeWidth="10"
                pathLength="1"
                strokeDasharray="1"
                className="project-countdown"
                onAnimationEnd={() => changeOpen(true)}
              />
            </svg>
          )}
        </span>
      </Button>
      <Modal.Backdrop>
        <Modal.Container placement="center" scroll="inside">
          <Modal.Dialog className="sm:max-w-[760px]">
            <Modal.CloseTrigger aria-label="Close preview" />
            <Modal.Header className="pr-10">
              <Modal.Heading className="text-2xl font-semibold tracking-tight">
                {title}
              </Modal.Heading>
              {date && <p className="text-sm text-muted">{date}</p>}
            </Modal.Header>
            <Modal.Body className="space-y-5">
              <ProjectArtwork {...props} />
              <Markdown className="space-y-3 text-pretty leading-relaxed [&_a]:underline [&_a]:underline-offset-4">
                {description}
              </Markdown>
              <div className="flex flex-wrap gap-2">
                {technologies.map((technology) => (
                  <Chip key={technology} variant="secondary">
                    {technology}
                  </Chip>
                ))}
              </div>
            </Modal.Body>
            {href && (
              <Modal.Footer>
                <a
                  href={href}
                  onClick={() => track("project_click", { title, href })}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-foreground"
                >
                  {href.startsWith("https://github.com/")
                    ? "View on GitHub"
                    : "Visit project"}
                  <ArrowUpRight aria-hidden className="size-4" />
                </a>
              </Modal.Footer>
            )}
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}

export function ProjectCard(props: Props) {
  const { title, date, href, description, technologies, mockups, summary } =
    props;
  return (
    <Card className="group relative gap-0 overflow-visible rounded-none bg-transparent p-0 shadow-none">
      {mockups && (
        <div className="relative mb-4">
          <ProjectArtwork {...props} />
          {/* The preview trigger covers only the image, so the countdown starts on the image. */}
          {summary && <ProjectPreview {...props} />}
        </div>
      )}
      {summary && !mockups && <ProjectPreview {...props} />}
      <Card.Header className="gap-1">
        <h3 className="text-xl font-semibold tracking-tight">
          {href ? (
            <a
              href={href}
              className={`flex items-center justify-between hover:underline ${summary ? "relative z-10" : "after:absolute after:inset-0 after:rounded-2xl"}`}
              onClick={() => track("project_click", { title, href })}
            >
              {title}
              <ArrowUpRight
                aria-hidden
                className="size-5 text-muted group-hover:text-foreground"
              />
            </a>
          ) : (
            title
          )}
        </h3>
        {date && !summary && <span className="text-xs text-muted">{date}</span>}
      </Card.Header>
      <Card.Content className="mt-2">
        <Markdown className="text-pretty text-[15px] leading-relaxed text-muted">
          {summary ?? description}
        </Markdown>
      </Card.Content>
      <Card.Footer className="mt-3 flex-wrap text-sm text-muted">
        {technologies.join(", ")}
      </Card.Footer>
    </Card>
  );
}
