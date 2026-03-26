import { useMDXComponent } from "next-contentlayer/hooks";
import Navbar from "./Navbar";
import Image from "next/image";
import Tweet from "./Tweet";

interface MdxProps {
  code: string;
  tweets?: Record<string, any>;
}

const components = {
  Navbar: Navbar,
  Image: (props: any) => <Image {...props} />,
  Tweet: Tweet,
};

export default function Mdx({ code, tweets }: MdxProps) {
  const Component = useMDXComponent(code);

  const StaticTweet = ({ id }: { id: string }) => {
    const tweet = tweets?.find((tweet: any) => tweet.id === id);
    return <Tweet {...tweet} />;
  };

  return (
    <article className="prose prose-quoteless font-normal dark:text-white/90 prose-neutral dark:prose-invert">
      <Component components={{ ...components, StaticTweet }} />
    </article>
  );
}
