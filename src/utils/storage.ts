
class MemoryStorage {
  private storage = new Map<string, string>();

  getItem(key: string): string | null {
    return this.storage.get(key) || null;
  }

  setItem(key: string, value: string): void {
    this.storage.set(key, value);
  }

  removeItem(key: string): void {
    this.storage.delete(key);
  }
}

const isLocalStorageAvailable = (): boolean => {
  try {
    const testKey = '__test__';
    window.localStorage.setItem(testKey, testKey);
    window.localStorage.removeItem(testKey);
    return true;
  } catch (e) {
    return false;
  }
};

const getStorage = () => {
  if (isLocalStorageAvailable()) {
    return window.localStorage;
  }
  return new MemoryStorage();
};

const storage = getStorage();

export const safeStorage = {
  getItem(key: string): string | null {
    return storage.getItem(key);
  },
  
  setItem(key: string, value: string): void {
    storage.setItem(key, value);
  },
  
  removeItem(key: string): void {
    storage.removeItem(key);
  }
};
