import * as React from "react";
import { cn } from "../lib/cn";

const Heading = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h1
    ref={ref}
    className={cn(`font-semibold text-3xl md:text-4xl pt-3 mb-4`, className)}
    {...props}
  >
    {props.children}
  </h1>
));
Heading.displayName = "Heading";

export { Heading };
