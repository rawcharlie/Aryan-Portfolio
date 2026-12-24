import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger"
  | "outline";

export interface BadgeProps extends ComponentPropsWithRef<"span"> {
  variant?: BadgeVariant;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default: "bg-foreground text-background",
  primary: "border border-primary/20 bg-primary-muted text-primary",
  secondary: "bg-secondary text-secondary-foreground",
  success: "border border-success/20 bg-success-muted text-success",
  warning: "border border-warning/20 bg-warning-muted text-warning",
  danger: "border border-destructive/20 bg-destructive-muted text-destructive",
  outline: "border border-border bg-transparent text-foreground",
};

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap transition-colors",
        VARIANT_CLASSES[variant],
        className
      )}
      {...props}
    />
  );
}
