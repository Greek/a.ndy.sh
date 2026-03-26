import { allBlogs } from "../../../../.contentlayer/generated";
import Mdx from "@/components/Mdx";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Balancer from "react-wrap-balancer";
import { BASE_URL } from "@/lib/constants";

export async function generateStaticParams() {
  return allBlogs.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata | undefined> {
  const post = allBlogs.find((post) => post.slug === params.slug);
  if (!post) {
    return;
  }

  const {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
    slug,
  } = post;
  const ogImage = `${BASE_URL}/og/?title=${title}&summary=${description}`;

  return {
    title,
    description: description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      url: `${BASE_URL}/blog/${slug}`,
      images: [
        {
          url: ogImage,
        },
      ],
      siteName: "ndy.sh"
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function Blog({ params }: any) {
  const post = allBlogs.find((post) => post.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <section className="mb-24">
        <script type="application/ld+json">
          {JSON.stringify(post.structuredData)}
        </script>
        <h1>
          <Balancer>{post.title}</Balancer>
        </h1>
        <p className={`pt-0 text-neutral-500 font-normal`}>{post.summary}</p>
        <div className="grid grid-cols-[auto_1fr_auto] items-center mt-4 mb-8 text-sm max-w-[650px] font-mono">
          {post.publishedAt}
          <div className="h-[0.2em] bg-neutral-50 dark:bg-neutral-800 mx-2" />
        </div>
        <Mdx code={post.body.code} />
      </section>
    </>
  );
}
