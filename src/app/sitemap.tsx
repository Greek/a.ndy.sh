import { BASE_URL } from "@/lib/constants";
import { allBlogs } from "contentlayer/generated";

export default async function sitemap() {
  const blogs = allBlogs
    .filter((post) => {
      return post.guide == false;
    })
    .map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: post.publishedAt,
    }));

  const routes = ["", "/blog"].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date().toISOString().split("T")[0],
  }));

  return [...routes, ...blogs];
}
