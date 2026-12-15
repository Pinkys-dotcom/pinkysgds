import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import TrackedLink from "@/components/TrackedLink";
import { blogPosts, getBlogPost, type ContentBlock } from "@/lib/blog";
import { site } from "@/lib/site";

const siteUrl = "https://pinkysgaragedoors.com";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const title = post.seoTitle ?? `${post.title} | Pinky's Garage Doors`;
  const url = `/blog/${post.slug}`;
  const image = post.image
    ? { url: post.image.src, width: post.image.width, height: post.image.height }
    : { url: "/images/og-image.jpg", width: 1200, height: 630 };

  return {
    title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.date,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.description,
      images: [image.url],
    },
  };
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Renders the **bold** and [label](/link) markup used in post text.
function Rich({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    if (part.startsWith("**")) {
      return (
        <strong key={i} className="font-bold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <Link key={i} href={link[2]} className="font-semibold text-rose underline hover:text-rose-dark">
          {link[1]}
        </Link>
      );
    }
    return part;
  });
}

function Items({ items }: { items: string[] }) {
  return items.map((item) => (
    <li key={item}>
      <Rich text={item} />
    </li>
  ));
}

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="mt-10 text-2xl font-extrabold text-ink">{block.text}</h2>;
    case "h3":
      return <h3 className="mt-8 text-xl font-bold text-ink">{block.text}</h3>;
    case "ul":
      return (
        <ul className="mt-4 list-disc space-y-2 pl-6 text-ink/70">
          <Items items={block.items} />
        </ul>
      );
    case "ol":
      return (
        <ol className="mt-4 list-decimal space-y-3 pl-6 text-ink/70">
          <Items items={block.items} />
        </ol>
      );
    case "summary":
      return (
        <div className="mt-6 rounded-lg border border-ink/10 bg-white p-6 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-wide text-rose">{block.title}</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-ink/70">
            <Items items={block.items} />
          </ul>
        </div>
      );
    case "table":
      return (
        <div className="mt-6 overflow-x-auto rounded-lg border border-ink/10 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-ink text-cream">
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} scope="col" className="p-3 font-bold">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-t border-ink/10 align-top">
                  {row.map((cell) => (
                    <td key={cell} className="p-3 text-ink/70">
                      <Rich text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "p":
    default:
      return (
        <p className="mt-4 text-ink/70">
          <Rich text={block.text} />
        </p>
      );
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    ...(post.image && { image: `${siteUrl}${post.image.src}` }),
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="bg-ink text-cream">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <p className="text-sm text-cream/60">{formatDate(post.date)}</p>
          <h1 className="mt-2 text-3xl font-extrabold uppercase sm:text-4xl">{post.title}</h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <article>
          {post.image && (
            <Image
              src={post.image.src}
              alt={post.image.alt}
              width={post.image.width}
              height={post.image.height}
              priority
              sizes={
                post.image.width > post.image.height
                  ? "(min-width: 768px) 720px, 92vw"
                  : "(min-width: 768px) 440px, 90vw"
              }
              className="mx-auto mb-8 h-auto max-h-[520px] w-auto rounded-lg shadow-sm"
            />
          )}
          {post.content.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </article>

        <div className="mt-14 rounded-lg bg-ink-soft p-8 text-center text-cream">
          <h2 className="text-xl font-extrabold uppercase">Need Garage Door Help in Phoenix?</h2>
          <p className="mt-2 text-cream/80">
            Pinky&apos;s Garage Doors offers same-day repair and free estimates across the Valley.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <TrackedLink
              href="/book"
              event="book_now_click"
              location="blog_post"
              className="rounded-md bg-rose px-6 py-3 text-sm font-bold uppercase tracking-wide text-ink hover:bg-rose-dark transition-colors"
            >
              Get a Free Estimate
            </TrackedLink>
            <TrackedLink
              href={site.phoneHref}
              external
              event="call_click"
              location="blog_post"
              className="rounded-md border border-cream/40 px-6 py-3 text-sm font-bold uppercase tracking-wide text-cream hover:bg-cream/10 transition-colors"
            >
              Call {site.phone}
            </TrackedLink>
          </div>
        </div>
      </section>
    </>
  );
}
