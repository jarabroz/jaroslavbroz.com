import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/app/components/SiteHeader";
import { SiteFooter } from "@/app/components/SiteFooter";
import { formatDate, getPost, getPosts, postHref, renderMarkdown } from "@/lib/insights";

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = getPosts()
    .filter((p) => !p.external)
    .map((p) => ({ slug: p.slug }));
  // A static export needs at least one param; "_" 404s via notFound() below.
  return slugs.length > 0 ? slugs : [{ slug: "_" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Jaroslav Brož`,
    description: post.summary,
    alternates: { canonical: `/insights/${post.slug}/` },
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
      url: `https://jaroslavbroz.com/insights/${post.slug}/`,
      images: [{ url: `/share/post-${post.slug}.png`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
      images: [`/share/post-${post.slug}.png`],
    },
  };
}

export default async function PostPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const more = getPosts().filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <SiteHeader />
      <main>
        <article className="hero-bg">
          <div className="mx-auto max-w-3xl px-6 pb-24 pt-36 sm:pt-44">
            <a href="/insights/" className="text-sm text-muted hover:text-foreground">
              ← All insights
            </a>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              {post.category}
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 text-sm text-muted">
              Jaroslav Brož · {formatDate(post.date)}
              {post.minutes ? ` · ${post.minutes} min read` : ""}
            </p>
            <div
              className="post-body mt-10"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }}
            />
            {post.source && (
              <p className="mt-10 text-sm text-muted">
                Originally published on{" "}
                <a href={post.source} className="text-accent hover:underline">
                  LinkedIn
                </a>{" "}
                in The Brož Code, {formatDate(post.date)}.
              </p>
            )}
            <div className="glass mt-10 flex items-center gap-5 rounded-2xl p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/jaroslav.jpg"
                alt="Jaroslav Brož"
                width={64}
                height={64}
                className="h-16 w-16 shrink-0 rounded-full object-cover"
              />
              <p className="text-sm text-muted">
                <span className="font-semibold text-foreground">Jaroslav Brož</span> is
                Head of Technology at Dlubal Software. He writes about AI, APIs and
                structural engineering.{" "}
                <a href="/" className="text-accent hover:underline">
                  More about me →
                </a>
              </p>
            </div>
            {more.length > 0 && (
              <section className="mt-14 border-t border-border pt-8">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Keep reading
                </h2>
                <ul className="mt-4 space-y-4">
                  {more.map((p) => (
                    <li key={p.slug}>
                      <a href={postHref(p)} className="group block">
                        <p className="font-medium group-hover:text-accent">{p.title}</p>
                        <p className="mt-1 text-sm text-muted">
                          {formatDate(p.date)}
                          {p.minutes ? ` · ${p.minutes} min read` : ""}
                        </p>
                      </a>
                    </li>
                  ))}
                </ul>
                <a href="/insights/" className="mt-5 inline-block text-sm text-accent hover:underline">
                  All insights →
                </a>
              </section>
            )}
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
