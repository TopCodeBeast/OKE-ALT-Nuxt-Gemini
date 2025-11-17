// Convert a string (like metadata URL) to hex for XRPL NFToken URI field.
export function stringToHex(str: string): string {
  const encoder = new TextEncoder()
  const bytes = encoder.encode(str)
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}
