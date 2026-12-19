import { useId, type HTMLAttributes, type ReactNode } from "react"
import { cx } from "../../core/cx"
import { useControllableState } from "../../core/hooks"
import { DownChevron } from "../../core/icons"

export interface AccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  title: ReactNode
  subtitle?: ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
  children: ReactNode
}

/** * Expandable disclosure section for progressive settings and FAQs. */
export function Accordion({
  title,
  subtitle,
  open,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  className,
  children,
  ...rest
}: AccordionProps) {
  const [isOpen, setIsOpen] = useControllableState(open, defaultOpen, onOpenChange)
  const triggerId = useId()
  const panelId = useId()

  return (
    <div className={cx("accordion", isOpen && "accordion-open", disabled && "accordion-disabled", className)} {...rest}>
      <button
        id={triggerId}
        type="button"
        disabled={disabled}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="accordion-trigger"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="accordion-heading">
          <span className="accordion-title">{title}</span>
          {subtitle ? <span className="accordion-subtitle">{subtitle}</span> : null}
        </span>
        <DownChevron className={cx("accordion-chevron", isOpen && "accordion-chevron-open")} />
      </button>
      {isOpen ? (
        <div id={panelId} role="region" aria-labelledby={triggerId} className="accordion-panel">
          {children}
        </div>
      ) : null}
    </div>
  )
}
