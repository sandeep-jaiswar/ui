import React, { createContext, useContext, useId, useState, type ReactNode } from "react"
import { useEscapeKey } from "../../hooks/use-escape-key"
import { mergeRefs } from "../../hooks/use-merge-refs"
import { useFocusTrap } from "../../primitives/FocusTrap"
import { Portal } from "../../primitives/Portal"
import { Presence } from "../../primitives/Presence"
import { cn } from "../../utils/cn"
import "./drawer.css"

interface DrawerContextType {
  open: boolean
  setOpen: (open: boolean) => void
  titleId: string
  descriptionId: string
}

const DrawerContext = createContext<DrawerContextType | undefined>(undefined)

const useDrawer = () => {
  const ctx = useContext(DrawerContext)
  if (!ctx) throw new Error("useDrawer must be used within a Drawer")
  return ctx
}

interface DrawerProps {
  children: ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

/**
 * Drawer for sliding panel overlays.
 * Supports left/right/top/bottom positioning.
 * Zero external dependencies.
 *
 * @example
 * <Drawer>
 *   <DrawerTrigger>Open</DrawerTrigger>
 *   <DrawerContent side="right">Content</DrawerContent>
 * </Drawer>
 */
export const Drawer = ({ children, open: controlledOpen, onOpenChange }: DrawerProps) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false)
  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen! : uncontrolledOpen
  const setOpen = onOpenChange ?? setUncontrolledOpen
  const uniqueId = useId()

  return (
    <DrawerContext.Provider
      value={{
        open,
        setOpen,
        titleId: `drawer-title-${uniqueId}`,
        descriptionId: `drawer-description-${uniqueId}`,
      }}
    >
      {children}
    </DrawerContext.Provider>
  )
}

interface DrawerTriggerProps {
  children: ReactNode
  className?: string
  asChild?: boolean
}

export const DrawerTrigger = ({ children, className, asChild = false }: DrawerTriggerProps) => {
  const { open, setOpen } = useDrawer()
  const triggerProps = {
    type: "button" as const,
    onClick: (event: React.MouseEvent<HTMLElement>) => {
      setOpen(true)
      if (React.isValidElement<{ onClick?: React.MouseEventHandler }>(children)) {
        children.props.onClick?.(event)
      }
    },
    "aria-expanded": open,
    "aria-haspopup": "dialog" as const,
    className: cn("drawer-trigger", className, React.isValidElement<{ className?: string }>(children) && children.props.className),
  }

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<typeof triggerProps>, triggerProps)
  }

  return (
    <button
      {...triggerProps}
    >
      {children}
    </button>
  )
}

interface DrawerContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: "left" | "right" | "top" | "bottom"
}

export const DrawerContent = React.forwardRef<HTMLDivElement, DrawerContentProps>(
  ({ children, className, side = "right", ...props }, ref) => {
    const { open, setOpen, titleId, descriptionId } = useDrawer()
    const trapRef = useFocusTrap(open)
    useEscapeKey(() => setOpen(false), open)

    return (
      <Presence present={open}>
        {({ present, ref: presenceRef }) => (
          <Portal>
            <div ref={presenceRef} className="drawer-presence" data-state={present ? "open" : "closed"}>
              <div className="drawer-overlay" onClick={() => setOpen(false)} aria-hidden="true" />
              <div
                ref={mergeRefs(ref, trapRef as React.Ref<HTMLDivElement>)}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                aria-describedby={descriptionId}
                tabIndex={-1}
                data-side={side}
                data-state={present ? "open" : "closed"}
                className={cn("drawer-content", className)}
                {...props}
              >
                {children}
              </div>
            </div>
          </Portal>
        )}
      </Presence>
    )
  }
)
DrawerContent.displayName = "DrawerContent"

export const DrawerHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("drawer-header", className)} {...props} />
)
DrawerHeader.displayName = "DrawerHeader"

export const DrawerFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("drawer-footer", className)} {...props} />
)
DrawerFooter.displayName = "DrawerFooter"

export const DrawerTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, children, ...props }, ref) => {
    const { titleId } = useDrawer()
    return (
      <h2 ref={ref} id={titleId} className={cn("drawer-title", className)} {...props}>
        {children}
      </h2>
    )
  }
)
DrawerTitle.displayName = "DrawerTitle"

export const DrawerDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => {
    const { descriptionId } = useDrawer()
    return <p ref={ref} id={descriptionId} className={cn("drawer-description", className)} {...props} />
  }
)
DrawerDescription.displayName = "DrawerDescription"
