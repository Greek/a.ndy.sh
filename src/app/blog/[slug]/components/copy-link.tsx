"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { CopyIcon } from "lucide-react";

export default function CopyLink({ url }: { url: string }) {
  return (
    <div
      className={`mt-2 text-sm inline-flex flex-row gap-2 items-center border w-auto rounded-md px-2 py-1 dark:border-neutral-800 cursor-pointer  ease-out active:scale-95 transition-all`}
      onClick={() => navigator.clipboard.writeText(`${url}`)}
    >
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger>
            <a className="w-72 truncate">{url}</a>
          </TooltipTrigger>
          <CopyIcon height={12} width={12} />
          <TooltipContent align="end" side="bottom" sideOffset={17}>
            Click to copy!
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}
