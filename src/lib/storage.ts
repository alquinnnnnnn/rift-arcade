// localStorage can throw (private windows, blocked cookies), so every access
// is wrapped. The game still works without it; progress just isn't saved.

export function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}

export function save(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // ignore: storage is a convenience, not a requirement
  }
}
