import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        editorial: "rounded-none border-b border-primary bg-transparent px-0 text-primary shadow-none hover:border-foreground hover:text-foreground",
        gallery: "h-auto w-full flex-col items-stretch justify-start gap-0 whitespace-normal rounded-none bg-transparent p-0 text-left shadow-none hover:bg-transparent",
        filter: "rounded-none border-b border-transparent bg-transparent px-0 text-muted-foreground shadow-none hover:text-foreground data-[active=true]:border-primary data-[active=true]:text-primary",
        ocean: "rounded-full bg-action text-action-foreground shadow-none hover:bg-action/90",
        sea: "rounded-full bg-seafoam text-ocean shadow-none hover:bg-seafoam/85",
        category: "rounded-full border border-border bg-transparent text-muted-foreground shadow-none hover:bg-background hover:text-foreground data-[active=true]:border-action data-[active=true]:bg-action data-[active=true]:text-action-foreground",
        circle: "rounded-full bg-background text-foreground shadow-none hover:bg-seafoam hover:text-ocean",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
