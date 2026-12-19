/** * Joins truthy class names. Tiny, dependency-free replacement for `clsx`. */
export function cx(...names: Array<string | false | null | undefined>): string {
  return names.filter(Boolean).join(" ")
}
