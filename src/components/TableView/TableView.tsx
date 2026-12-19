import type { HTMLAttributes, ReactNode } from "react"
import { cx } from "../../core/cx"
import { CheckMark, DisclosureChevron } from "../../core/icons"

export type TableViewVariant = "full" | "inset" | "plain"

export interface TableViewProps extends HTMLAttributes<HTMLDivElement> {
  /** * Use `inset` for rounded indented groups, `plain` for flat edge-to-edge lists. Defaults to `full`. */
  variant?: TableViewVariant
  children: ReactNode
}

/** * Grouped list container. Put `TableSection`s inside. */
export function TableView({ variant = "full", className, children, ...rest }: TableViewProps) {
  return (
    <div className={cx("table", `table-${variant}`, className)} {...rest}>
      {children}
    </div>
  )
}

export interface TableSectionProps extends HTMLAttributes<HTMLElement> {
  header?: ReactNode
  footer?: ReactNode
  children: ReactNode
}

/** * A group of cells with optional header and footer text. */
export function TableSection({ header, footer, className, children, ...rest }: TableSectionProps) {
  return (
    <section className={cx("table-section", className)} {...rest}>
      {header ? <h2 className="table-section-header">{header}</h2> : null}
      <ul className="table-rows">{children}</ul>
      {footer ? <p className="table-section-footer">{footer}</p> : null}
    </section>
  )
}

export type CellAccessory = "none" | "disclosure" | "checkmark"

export interface TableCellProps extends Omit<HTMLAttributes<HTMLLIElement>, "title"> {
  title: ReactNode
  /** * Secondary line rendered below `title`. */
  subtitle?: ReactNode
  /** * Secondary value shown on the trailing side, for example "Off" or "Wi-Fi". */
  detail?: ReactNode
  /** * Leading icon or image. */
  icon?: ReactNode
  /** * Optional background color to frame `icon` in a 28×28 rounded badge. */
  iconBackground?: string
  /** * Optional badge pill rendered in the trailing area before `detail` and `accessory`. */
  badge?: ReactNode
  accessory?: CellAccessory
  /** * Making a cell tappable renders its content as a button. */
  onPress?: () => void
  disabled?: boolean
}

/** * A single row. Tappable when `onPress` is given. */
export function TableCell({
  title,
  subtitle,
  detail,
  icon,
  iconBackground,
  badge,
  accessory = "none",
  onPress,
  disabled = false,
  className,
  ...rest
}: TableCellProps) {
  const content = (
    <>
      {icon ? (
        <span
          className={cx("table-icon", iconBackground && "table-icon-badge")}
          style={iconBackground ? { backgroundColor: iconBackground } : undefined}
        >
          {icon}
        </span>
      ) : null}
      <span className="table-text">
        <span className="table-title">{title}</span>
        {subtitle ? <span className="table-subtitle">{subtitle}</span> : null}
      </span>
      <span className="table-trailing">
        {badge !== undefined ? <span className="table-badge">{badge}</span> : null}
        {detail !== undefined ? <span className="table-detail">{detail}</span> : null}
        {accessory === "disclosure" ? <DisclosureChevron className="table-accessory" /> : null}
        {accessory === "checkmark" ? <CheckMark className="table-accessory table-accessory-check" /> : null}
      </span>
    </>
  )

  return (
    <li className={cx("table-row", className)} {...rest}>
      {onPress ? (
        <button type="button" className="table-cell table-cell-button" onClick={onPress} disabled={disabled}>
          {content}
        </button>
      ) : (
        <div className="table-cell">{content}</div>
      )}
    </li>
  )
}
