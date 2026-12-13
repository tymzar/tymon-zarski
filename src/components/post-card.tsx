"use client";

import { formatPostDate } from "@/utils/post-date";
import type { PostData } from "@/utils/gatherPosts";
import { Card } from "@heroui/react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { track } from "@/utils/analytics";

type PostCardProps = Pick<
  PostData,
  "id" | "coverImage" | "project" | "part" | "title" | "date"
>;

export function PostCard({
  id,
  coverImage,
  project,
  part,
  title,
  date,
}: PostCardProps) {
  return (
    <Link
      href={`/blog/${id}`}
      className="group block min-w-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
      onClick={() => track("blog_read_more_click", { id })}
    >
      <Card className="h-full gap-0 rounded-2xl border border-separator bg-surface p-0 shadow-none transition-colors group-hover:border-muted/60">
        <div className="relative isolate m-2 mb-0 aspect-[2/1] overflow-hidden rounded-xl bg-[#f3f3ef]">
          <Image
            fill
            sizes="(max-width: 639px) 100vw, 400px"
            alt=""
            className="object-contain p-3 mix-blend-multiply motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.04]"
            src={coverImage}
          />
        </div>
        <Card.Content className="gap-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted sm:text-sm">
            <time dateTime={date.toISOString()}>{formatPostDate(date)}</time>
            {(project || part != null) && (
              <>
                <span aria-hidden className="h-px flex-1 bg-separator" />
                <span>
                  {[project, part != null && `Part ${part}`]
                    .filter(Boolean)
                    .join(" / ")}
                </span>
              </>
            )}
          </div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-pretty text-lg sm:text-xl leading-snug font-semibold tracking-tight">
              {title}
            </h3>
            <ArrowUpRight
              aria-hidden
              className="mt-1 size-5 shrink-0 text-muted group-hover:text-foreground motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </div>
        </Card.Content>
      </Card>
    </Link>
  );
}
