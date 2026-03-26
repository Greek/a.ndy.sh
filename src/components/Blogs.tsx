import { allBlogs } from "../../.contentlayer/generated";
import Link from "next/link";
import { ReactElement } from "react";

export default function Blogs({ limit }: { limit?: any }) {
  const guideBlogs = allBlogs.filter((blog) => blog.guide === true);
  const totalBlogs = allBlogs.length - guideBlogs.length;

  return (
    <>
      {
        allBlogs
          .sort((a, b) => {
            if (new Date(a.publishedAt) > new Date(b.publishedAt)) {
              return -1;
            }
            return 1;
          })
          .filter((blog) => {
            return blog.guide === false;
          })
          .slice(0, limit)
          .map((blog) => (
            <>
              <Link href={`/blog/${blog.slug}`} className="no-underline flex flex-row justify-between items-center h-10 sm:h-12 font-mono px-2.5 hover:cursor-pointer hover:bg-neutral-100/80 dark:hover:bg-neutral-900/60">
                <span className="flex flex-row gap-x-4">
                  <p className="text-sm sm:text-base text-neutral-500">
                    {allBlogs.indexOf(blog) + 1}.
                  </p>
                  <p className="text-sm sm:text-base">
                    <b>{blog.title}</b>
                  </p>
                </span>
                <p className="text-sm sm:text-base">{blog.publishedAt}</p>
            </Link>
            </>
          )) as unknown as ReactElement<any, any>
      }

      {limit && totalBlogs > limit && (
        <span className="flex justify-end text-sm">
          <Link href={"/blog"}>psst.. there&apos;s more here</Link>
        </span>
      )}
    </>
  );
}
