/**
 * Centralized localStorage management
 * All localStorage keys and operations in one place
 */

// Storage keys
export const STORAGE_KEYS = {
  USERS: 'vst_users',
  CURRENT_USER: 'vst_current_user',
  POSTS: 'vst_posts',
  GROUPS: 'vst_groups',
  ORDERS: 'vst_orders',
  TICKETS: 'vst_tickets',
  GROUP_MESSAGES: (groupId: string) => `vst_group_messages_${groupId}`,
} as const;

/**
 * Generic get from localStorage with type safety
 */
export function getFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    return JSON.parse(raw) as T;
  } catch (e) {
    console.error(`Failed to parse localStorage key: ${key}`, e);
    return defaultValue;
  }
}

/**
 * Generic set to localStorage
 */
export function setToStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Failed to save to localStorage key: ${key}`, e);
  }
}

/**
 * Remove from localStorage
 */
export function removeFromStorage(key: string): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(key);
  } catch (e) {
    console.error(`Failed to remove localStorage key: ${key}`, e);
  }
}

/**
 * Clear all VST storage (except auth)
 */
export function clearVSTStorage(keepAuth = true): void {
  if (typeof window === 'undefined') return;

  const keysToKeep: string[] = keepAuth ? [STORAGE_KEYS.USERS, STORAGE_KEYS.CURRENT_USER] : [];

  Object.keys(localStorage).forEach(key => {
    if (key.startsWith('vst_') && !keysToKeep.includes(key)) {
      localStorage.removeItem(key);
    }
  });
}

