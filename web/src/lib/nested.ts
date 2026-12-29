function configPathParts(path: string): string[] {
  const parts = path.split(".");
  if (parts.some((part) => part === "__proto__" || part === "constructor" || part === "prototype")) {
    throw new TypeError("Unsafe config path");
  }
  return parts;
}

export function getNestedValue(obj: Record<string, unknown>, path: string): unknown {
  const parts = configPathParts(path);
  let cur: unknown = obj;
  for (const p of parts) {
    if (cur == null || typeof cur !== "object" || !Object.hasOwn(cur, p)) return undefined;
    cur = (cur as Record<string, unknown>)[p];
  }
  return cur;
}

export function setNestedValue(obj: Record<string, unknown>, path: string, value: unknown): Record<string, unknown> {
  const parts = configPathParts(path);
  const clone = structuredClone(obj);
  let cur: Record<string, unknown> = clone;
  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i];
    const child = Object.getOwnPropertyDescriptor(cur, key)?.value;
    if (child !== null && typeof child === "object") {
      cur = child;
    } else {
      const next = {};
      Object.defineProperty(cur, key, { value: next, writable: true, enumerable: true, configurable: true });
      cur = next;
    }
  }
  const key = parts[parts.length - 1];
  Object.defineProperty(cur, key, Object.hasOwn(cur, key)
    ? { value }
    : { value, writable: true, enumerable: true, configurable: true });
  return clone;
}