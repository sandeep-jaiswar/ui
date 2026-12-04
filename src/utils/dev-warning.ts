export function devWarning(message: string): void {
  if (process.env.NODE_ENV !== "production") {
    const runtimeConsole = Reflect.get(globalThis, "console") as Console | undefined
    runtimeConsole?.warn(message)
  }
}
