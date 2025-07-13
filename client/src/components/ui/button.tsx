import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 backdrop-blur-sm border border-white/10 shadow-lg hover:shadow-xl",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-white hover:from-cyan-400/30 hover:to-purple-400/30 hover:shadow-cyan-500/25",
        destructive:
          "bg-gradient-to-r from-red-500/20 to-red-600/20 text-white hover:from-red-400/30 hover:to-red-500/30 hover:shadow-red-500/25",
        outline:
          "border border-gray-400/30 bg-gray-900/20 text-gray-200 hover:bg-gray-800/30 hover:border-gray-300/50 hover:shadow-gray-500/25",
        secondary:
          "bg-gradient-to-r from-gray-600/20 to-gray-700/20 text-white hover:from-gray-500/30 hover:to-gray-600/30 hover:shadow-gray-500/25",
        ghost: "bg-transparent border-transparent hover:bg-gray-800/30 hover:border-gray-600/30 text-gray-200",
        link: "text-cyan-400 underline-offset-4 hover:underline bg-transparent border-transparent",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
