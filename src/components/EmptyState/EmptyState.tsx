import type { HTMLAttributes, ReactNode } from "react"
import { cx } from "../../core/cx"

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  icon?: ReactNode
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  secondaryAction?: ReactNode
  compact?: boolean
}

/** Centered zero-data placeholder with optional icon, copy and actions. */
export function EmptyState({
  icon,
  title,
  description,
  action,
  secondaryAction,
  compact = false,
  className,
  ...rest
}: EmptyStateProps) {
  return (
    <div className={cx("ios-empty-state", compact && "ios-empty-state--compact", className)} {...rest}>
      {icon ? (
        <div className="ios-empty-state__icon" aria-hidden="true">
          {icon}
        </div>
      ) : null}
      <h3 className="ios-empty-state__title">{title}</h3>
      {description ? <p className="ios-empty-state__description">{description}</p> : null}
      {action || secondaryAction ? (
        <div className="ios-empty-state__actions">
          {action}
          {secondaryAction}
        </div>
      ) : null}
    </div>
  )
}
