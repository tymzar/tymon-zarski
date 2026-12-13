"use client";

import { useHeadingData } from "@/hooks/use-heading-data";
import { Avatar, Link, Tooltip } from "@heroui/react";
import { useIntersectionObserver } from "@/hooks/use-heading-observer";
import { DATA } from "@/data/resume";
import { ModeToggle } from "./mode-toggle";
import NextLink from "next/link";
import { usePathname } from "next/navigation";

export function TableOfContents() {
  const pathname = usePathname();
  const { nestedHeadings } = useHeadingData(pathname);
  const [activeHeading] = useIntersectionObserver(pathname);

  return (
    <nav
      aria-label="Table of contents"
      className="sticky top-0 flex h-dvh flex-col gap-10 pt-20 pb-8"
    >
      <div>
        <NextLink
          href="/"
          className="flex items-center gap-3 font-semibold tracking-tight"
        >
          <Avatar size="lg" className="shrink-0">
            <Avatar.Image src={DATA.avatarUrl} alt="" />
            <Avatar.Fallback>{DATA.initials}</Avatar.Fallback>
          </Avatar>
          {DATA.name}
        </NextLink>
        <div className="mt-3 flex items-center gap-4 pl-[60px]">
          {Object.values(DATA.contact.social)
            .filter((social) => social.navbar)
            .map((social) => (
              <Tooltip key={social.name}>
                <Link
                  aria-label={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-foreground"
                >
                  <social.icon className="size-5" />
                </Link>
                <Tooltip.Content>{social.name}</Tooltip.Content>
              </Tooltip>
            ))}
        </div>
      </div>
      <div className="min-h-0 overflow-y-auto py-1">
        {nestedHeadings.map(({ id, title }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={activeHeading === id ? "location" : undefined}
            className="block border-l-2 border-separator py-2.5 pl-5 text-sm font-medium text-muted hover:text-foreground aria-[current=location]:border-foreground aria-[current=location]:text-foreground"
          >
            {title}
          </a>
        ))}
      </div>
      <div className="mt-auto">
        <ModeToggle />
      </div>
    </nav>
  );
}
