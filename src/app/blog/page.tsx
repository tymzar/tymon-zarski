import { ClientBreadcrumbs } from "@/components/client-breadcrumbs";
import { PostCard } from "@/components/post-card";
import { getSortedPostsData } from "@/utils/gatherPosts";

export default async function Page() {
  // Newest first; each card shows its series and part number.
  const posts = getSortedPostsData();

  return (
    <main className="portfolio space-y-12 sm:space-y-16">
      <header>
        <ClientBreadcrumbs
          contents={[
            { href: "/", children: "Home" },
            { href: "/blog", children: "Writing" },
          ]}
        />
        <h1 className="mt-6 text-balance text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.05em]">
          Writing
        </h1>
        <p className="mt-4 max-w-[680px] text-pretty leading-relaxed text-muted sm:text-lg">
          Notes on the systems I build, from the first prototype to the
          decisions behind them.
        </p>
      </header>

      <section className="space-y-6">
        <h2 id="tc-posts">All posts</h2>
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
    </main>
  );
}
