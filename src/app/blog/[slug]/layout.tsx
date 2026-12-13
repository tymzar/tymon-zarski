import { getPostBySlug, getSortedPostsData } from "@/utils/gatherPosts";
import { ClientBreadcrumbs } from "@/components/client-breadcrumbs";

export async function generateStaticParams() {
  const posts = getSortedPostsData();
  return posts.map((post) => ({
    slug: post.id,
  }));
}

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;
  const postDetails = getPostBySlug(slug);

  return (
    <div className="portfolio">
      <ClientBreadcrumbs
        contents={[
          { href: "/", children: "Home" },
          { href: "/blog", children: "Writing" },
          {
            href: `/blog/${slug}`,
            children: postDetails.title,
            className:
              "max-w-[200px] sm:max-w-[360px] [&>span]:truncate [&>span]:overflow-hidden [&>span]:inline-block",
          },
        ]}
      />
      <main className="mt-6">{children}</main>
    </div>
  );
}
