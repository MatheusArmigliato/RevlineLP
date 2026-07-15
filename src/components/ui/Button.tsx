import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"

const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean, variant?: "primary" | "ghost" }>(
  ({ className, variant = "primary", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-bold uppercase tracking-wider transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-red-glow disabled:pointer-events-none disabled:opacity-50",
          variant === "primary" && "bg-red-primary text-white hover:bg-red-glow hover:shadow-[0_0_20px_rgba(255,34,51,0.5)] px-6 py-3",
          variant === "ghost" && "bg-transparent text-white border border-stroke hover:border-red-primary hover:text-red-primary px-6 py-3",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
