export function write(message = ""): void {
  process.stdout.write(`${message}\n`)
}

export function writeError(message: string): void {
  process.stderr.write(`${message}\n`)
}

export function writeWarning(message: string): void {
  process.stderr.write(`${message}\n`)
}
