// src/utils/safeStorage.ts

let storageChecked = false;
let cachedStorage: Storage | null = null;

export function safeLocalStorage(): Storage | null {
  if (storageChecked) return cachedStorage;
  storageChecked = true;
  try {
    if (typeof window === "undefined") return null;
    const testKey = "__storage_test__";
    window.localStorage.setItem(testKey, "1");
    window.localStorage.removeItem(testKey);
    cachedStorage = window.localStorage;
    return cachedStorage;
  } catch {
    cachedStorage = null;
    return null;
  }
}

export function safeSetItem(key: string, value: string): void {
  try {
    const storage = safeLocalStorage();
    if (storage) storage.setItem(key, value);
  } catch {
    // Ignore quota or privacy mode errors
  }
}

export function safeGetItem(key: string): string | null {
  try {
    const storage = safeLocalStorage();
    if (storage) return storage.getItem(key);
  } catch {
    // Ignore storage access errors
  }
  return null;
}
