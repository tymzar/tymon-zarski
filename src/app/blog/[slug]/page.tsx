import { formatPostDate } from "@/utils/post-date";
import { getPostBySlug, getSortedPostsData } from "@/utils/gatherPosts";
import Markdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import OptimizedImage from "next/image";

import type { Metadata, ResolvingMetadata } from "next";
import { DATA } from "@/data/resume";
import { globalComponents } from "@/components/mdx";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateStaticParams() {
  const posts = getSortedPostsData();
  return posts.map((post) => ({
    slug: post.id,
  }));
}

export async function generateMetadata(
  { params }: PageProps,
  parent: ResolvingMetadata
): Promise<Metadata> {
  // read route params
  const id = (await params).slug;

  // fetch data
  const post = getPostBySlug(id);

  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || [];

  return {
    title: post.title,
    openGraph: {
      images: [post.coverImage, ...previousImages],
    },
    keywords: post.keywords,
    description: post.description,
    twitter: {
      images: [post.coverImage],
      card: "summary_large_image",
      creator: `@${DATA.nick}`,
      description: post.description,
      title: post.title,
    },

    authors: [
      {
        name: DATA.name,
        url: DATA.url,
      },
    ],
  };
}

export default async function Page({ params }: PageProps) {
  const slug = (await params).slug;

  const postContent = getPostBySlug(slug);

  const nextPost = getSortedPostsData().find((post) => {
    if (
      !post.project &&
      !postContent.project &&
      !post.part &&
      !postContent.part
    ) {
      return false;
    }

    return (
      post.project === postContent.project &&
      post.part === (postContent.part ?? -1) + 1
    );
  });

  const prevPost = getSortedPostsData().find((post) => {
    if (
      !post.project &&
      !postContent.project &&
      !post.part &&
      !postContent.part
    ) {
      return false;
    }

    return (
      post.project === postContent.project &&
      post.part === (postContent.part ?? 1) - 1
    );
  });

  return (
    <article>
      <header>
        {postContent.project && (
          <p className="text-sm font-medium text-muted sm:text-base">
            {postContent.project}
            {postContent.part && ` · Part ${postContent.part}`}
          </p>
        )}
        <h1 className="mt-3 text-balance text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-semibold tracking-[-0.045em]">
          {postContent.title}
        </h1>
        <p className="mt-3 text-sm text-muted">
          <time dateTime={postContent.date.toISOString().slice(0, 10)}>
            {formatPostDate(postContent.date)}
          </time>
        </p>
      </header>

      <OptimizedImage
        src={postContent.coverImage}
        alt=""
        width={800}
        height={450}
        sizes="(max-width: 840px) 100vw, 800px"
        className="mt-8 aspect-video w-full rounded-2xl bg-white object-cover"
        loading="eager"
      />

      <Markdown
        rehypePlugins={[rehypeRaw]}
        components={globalComponents as any}
        className="prose mt-10 max-w-none text-pretty text-[15px] leading-relaxed text-foreground dark:prose-invert prose-headings:tracking-tight prose-h2:mt-12 prose-h3:mt-8 prose-img:rounded-xl"
      >
        {postContent.content}
      </Markdown>

      {(prevPost || nextPost) && (
        <nav
          aria-label="More in this series"
          className="mt-14 grid gap-4 border-t border-separator pt-6 sm:grid-cols-2"
        >
          {prevPost ? (
            <Link
              href={`/blog/${prevPost.id}`}
              className="group rounded-2xl p-4 hover:bg-surface-secondary"
            >
              <span className="inline-flex items-center gap-1 text-sm text-muted">
                <ArrowLeft className="size-4" /> Previous part
              </span>
              <span className="mt-1 block font-medium group-hover:underline">
                {prevPost.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {nextPost && (
            <Link
              href={`/blog/${nextPost.id}`}
              className="group rounded-2xl p-4 text-right hover:bg-surface-secondary"
            >
              <span className="inline-flex items-center gap-1 text-sm text-muted">
                Next part <ArrowRight className="size-4" />
              </span>
              <span className="mt-1 block font-medium group-hover:underline">
                {nextPost.title}
              </span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
