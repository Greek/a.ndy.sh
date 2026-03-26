import {
  Card,
  CardHeader,
  CardContent,
  CardDescription,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";

interface Props {
  title: string;
  description: string;
  external?: boolean;
  tags?: readonly string[];
  link?: string;
  border?: boolean;
}

export function ProjectCard({ title, description, tags, link, external = true, border = true}: Props) {
  return (
    <Card className={`flex flex-col overflow-hidden ${border ? "border border-muted dark:border-neutral-700 p-3" : "!border-transparent"} dark:bg-black dark:text-white`}>
      <CardHeader>
        <div className="space-y-1">
          <CardTitle className="text-base">
            {link ? (
              <a
                href={link}
                target={external ? "_blank" : "_self"}
                className="inline-flex items-center gap-1 hover:underline"
              >
                {title}{" "}
              </a>
            ) : (
              title
            )}
          </CardTitle>
          <div className="hidden font-mono text-xs underline print:visible">
            {link?.replace("https://", "").replace("www.", "").replace("/", "")}
          </div>
          <CardDescription className="font-mono text-xs dark:text-neutral-400">
            {description}
          </CardDescription>
        </div>
      </CardHeader>
      {tags && tags.length > 0 && <CardContent className="mt-auto flex">
        <div className="mt-2 flex flex-wrap gap-1">
          {tags.map((tag) => (
            <Badge
              className="px-1 py-0 text-[10px]"
              variant="secondary"
              key={tag}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent> }
    </Card>
  );
}
