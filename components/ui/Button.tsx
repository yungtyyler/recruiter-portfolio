import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2",
    "rounded-button text-button whitespace-nowrap",
    "transition-colors duration-200",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "motion-reduce:transition-none",
  ],
  {
    variants: {
      variant: {
        primary: ["bg-accent text-accent-foreground", "hover:bg-accent-hover"],
        secondary: [
          "border bg-card-surface text-primary-text",
          "hover:border-accent hover:text-accent",
        ],

        ghost: ["bg-transparent text-secondary-text", "hover:bg-tag-background hover:text-accent"],
      },
      size: {
        sm: "h-10 px-4",
        md: "h-12 px-6",
        lg: "h-14 px-8",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants>;

const Button = ({ className, variant, size, type = "button", ...props }: ButtonProps) => {
  return (
    <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
};

export default Button;
