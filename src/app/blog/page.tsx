import type { Metadata } from "next";
import Blogs from "@/components/Blogs";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "blog",
  description:
    "things i like to write about. mainly dev work and some music =)",
};

export default async function BlogPage() {
  return (
    <>
      <h1>Blog posts</h1>
      <Section className="mx-auto ">
        <p>
          Sometimes I like to write stuff. Check it out here, if interested.
        </p>
        <div>
          <Blogs />
        </div>
      </Section>
    </>
  );
}
