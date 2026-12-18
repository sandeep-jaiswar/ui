import { forwardRef, type HTMLAttributes } from "react"
import { cx } from "../../core/cx"

export type AvatarSize = "sm" | "md" | "lg" | "xl"
export type AvatarStatus = "online" | "offline" | "busy" | "away"
export type AvatarShape = "circle" | "rounded"

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  src?: string
  alt?: string
  /** Explicit initials fallback (e.g. "SJ"). Derived from `name` when omitted. */
  initials?: string
  /** Full name used for `aria-label` and automatic initials derivation. */
  name?: string
  size?: AvatarSize
  shape?: AvatarShape
  status?: AvatarStatus
  /** Custom background color when showing initials. */
  color?: string
}

function deriveInitials(name?: string): string {
  if (!name) return "?"
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return "?"
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

/** Circular or rounded user avatar with image, initials fallback, and optional status indicator. */
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { src, alt, initials, name, size = "md", shape = "circle", status, color, className, style, ...rest },
  ref,
) {
  const displayInitials = initials ?? deriveInitials(name)
  const label = alt ?? name ?? (initials ? `Avatar ${initials}` : "Avatar")

  return (
    <span
      ref={ref}
      role={src ? undefined : "img"}
      aria-label={src ? undefined : label}
      className={cx("ios-avatar", `ios-avatar--${size}`, `ios-avatar--${shape}`, className)}
      style={{ ...(color ? { backgroundColor: color } : undefined), ...style }}
      {...rest}
    >
      {src ? <img src={src} alt={label} className="ios-avatar__img" /> : <span>{displayInitials}</span>}
      {status ? (
        <span className={cx("ios-avatar__status", `ios-avatar__status--${status}`)} aria-label={`Status: ${status}`} />
      ) : null}
    </span>
  )
})
