"use client";

import { cn } from "@/lib/cn";
import { ArrowUpRight } from "lucide-react";
import { Url } from "next/dist/shared/lib/router/router";
import Link from "next/link";
import React from "react";

const LinkTo = React.forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement>
>(({ className, href, ...props }, ref) => (
  <Link
    href={href as Url}
    ref={ref}
    className={cn(`flex flex-row underline underline-offset-4`, className)}
    {...props}
  >
    {props.children}
  </Link>
));

LinkTo.displayName = "LinkTo";

const ExternalLinkTo = React.forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement>
>(({ className, href, ...props }, ref) => (
  <span className="inline-flex">
      <Link
        href={href as Url}
        ref={ref}
        className={cn(
          `inline-flex underline underline-offset-4 transition hover:text-white hover:bg-black dark:hover:bg-white dark:hover:text-black`,
          className
        )}
        {...props}
      >
        {props.children}
    <ArrowUpRight size={17} className={`ml-[.1em]`} />
      </Link>
  </span>
));

ExternalLinkTo.displayName = "ExternalLinkTo";

export { ExternalLinkTo, LinkTo };
