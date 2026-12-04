import React, { ReactNode, forwardRef } from "react"
import { cn } from "@/utils/cn"

interface InteractiveContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  variant?: "surface" | "ghost" | "glass"
  hoverEffect?: "lift" | "glow" | "none"
}

export const InteractiveContainer = forwardRef<HTMLDivElement, InteractiveContainerProps>(
  ({ children, variant = "surface", hoverEffect = "lift", className = "", style, ...props }, ref) => {
    const getVariantClasses = () => {
      switch (variant) {
        case "glass":
          return "bg-background/60 backdrop-blur-md border border-border/50 shadow-sm"
        case "ghost":
          return "hover:bg-accent hover:text-accent-foreground"
        case "surface":
        default:
          return "bg-card text-card-foreground border border-border shadow-sm"
      }
    }

    return (
      <div
        ref={ref}
        {...props}
        data-variant={variant}
        data-hover-effect={hoverEffect}
        className={cn(
          "interactive-container cursor-pointer transition-all duration-300 ease-in-out",
          getVariantClasses(),
          className
        )}
        style={
          {
            padding: "1rem",
            borderRadius: "var(--radius)",
            ["--interactive-glow-color" as string]: "hsl(var(--primary))",
            ...style,
          } as React.CSSProperties
        }
      >

        <style>
          {`
            .interactive-container:hover[data-hover-effect="lift"] {
                transform: translateY(-4px);
                box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
            }
            .interactive-container:hover[data-hover-effect="glow"] {
                box-shadow: 0 0 15px var(--interactive-glow-color);
            }
        `}
        </style>
        {children}
      </div>
    )
  }
)
InteractiveContainer.displayName = "InteractiveContainer"
