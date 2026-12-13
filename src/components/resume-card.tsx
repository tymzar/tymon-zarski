import { Accordion, Avatar } from "@heroui/react";
import { ArrowUpRight } from "lucide-react";

interface ResumeCardProps {
  logoUrl: string;
  title: string;
  subtitle: string;
  href: string;
  badges?: readonly string[];
  period: string;
  description?: string;
}

export function ResumeCard({
  logoUrl,
  title,
  subtitle,
  href,
  badges,
  period,
  description,
}: ResumeCardProps) {
  return (
    <Accordion.Item id={title + period}>
      <Accordion.Heading>
        <Accordion.Trigger className="gap-3 py-5 text-left sm:gap-4">
          <Avatar size="lg" className="shrink-0 bg-white">
            <Avatar.Image
              src={logoUrl}
              alt={title}
              className="object-contain"
            />
            <Avatar.Fallback>{title[0]}</Avatar.Fallback>
          </Avatar>
          <span className="grid min-w-0 flex-1 gap-x-3 gap-y-1 sm:grid-cols-[1fr_auto] sm:items-baseline">
            <span className="font-semibold tracking-tight">{title}</span>
            <span className="row-start-3 text-xs font-normal text-muted tabular-nums sm:row-start-auto sm:text-sm">
              {period}
            </span>
            <span className="text-sm font-normal text-muted sm:col-span-2">
              {subtitle}
            </span>
          </span>
          <Accordion.Indicator className="shrink-0 text-muted" />
        </Accordion.Trigger>
      </Accordion.Heading>
      <Accordion.Panel>
        <Accordion.Body className="space-y-3 pb-5 text-[15px] leading-relaxed sm:pl-16">
          {description && <p className="max-w-prose">{description}</p>}
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <a
              className="inline-flex items-center gap-1 font-medium hover:underline"
              href={href}
            >
              {title}
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
            {badges && <span className="text-muted">{badges.join(", ")}</span>}
          </div>
        </Accordion.Body>
      </Accordion.Panel>
    </Accordion.Item>
  );
}
