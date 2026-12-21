export function formatLength(count: number): string {
  return `${count} character${count === 1 ? "" : "s"}`;
}

export function headroom(count: number, limit = 199): string {
  return `${limit - count} to spare`;
}

export function label(name: string, value: string): string {
  return `${name}: ${value}`;
}
