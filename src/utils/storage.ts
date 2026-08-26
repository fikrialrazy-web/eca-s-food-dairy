import { CafeEntry, WishlistItem, ThemeType } from '../types';
import { INITIAL_ENTRIES, INITIAL_WISHLISTS, DEFAULT_LOVE_NOTE } from '../data/initialEntries';

const STORAGE_KEYS = {
  ENTRIES: 'eca_food_entries_v1',
  WISHLISTS: 'eca_food_wishlists_v1',
  THEME: 'eca_food_theme_v1',
  LOVE_NOTE: 'eca_love_note_v1',
  CUSTOM_NAME: 'eca_custom_name_v1'
};

export const getStoredEntries = (): CafeEntry[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ENTRIES);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(INITIAL_ENTRIES));
      return INITIAL_ENTRIES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_ENTRIES;
  } catch (err) {
    console.error('Failed to load entries from localStorage', err);
    return INITIAL_ENTRIES;
  }
};

export const saveEntries = (entries: CafeEntry[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(entries));
  } catch (err) {
    console.error('Failed to save entries to localStorage', err);
  }
};

export const getStoredWishlists = (): WishlistItem[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.WISHLISTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.WISHLISTS, JSON.stringify(INITIAL_WISHLISTS));
      return INITIAL_WISHLISTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_WISHLISTS;
  } catch (err) {
    console.error('Failed to load wishlists', err);
    return INITIAL_WISHLISTS;
  }
};

export const saveWishlists = (items: WishlistItem[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.WISHLISTS, JSON.stringify(items));
  } catch (err) {
    console.error('Failed to save wishlists', err);
  }
};

export const getStoredTheme = (): ThemeType => {
  try {
    const theme = localStorage.getItem(STORAGE_KEYS.THEME) as ThemeType;
    if (theme && ['rose', 'matcha', 'lilac', 'latte'].includes(theme)) {
      return theme;
    }
    return 'rose';
  } catch {
    return 'rose';
  }
};

export const saveTheme = (theme: ThemeType): void => {
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
};

export const getStoredLoveNote = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LOVE_NOTE);
    if (!raw) return DEFAULT_LOVE_NOTE;
    return JSON.parse(raw);
  } catch {
    return DEFAULT_LOVE_NOTE;
  }
};

export const saveLoveNote = (note: typeof DEFAULT_LOVE_NOTE) => {
  localStorage.setItem(STORAGE_KEYS.LOVE_NOTE, JSON.stringify(note));
};

// Utility to compress image before storing in LocalStorage
export const compressImage = (file: File, maxWidth = 900, quality = 0.75): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(img.src);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      };
      img.onerror = (error) => reject(error);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const exportDataAsJSON = () => {
  const data = {
    entries: getStoredEntries(),
    wishlists: getStoredWishlists(),
    loveNote: getStoredLoveNote(),
    exportDate: new Date().toISOString(),
    version: '1.0'
  };

  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(data, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', dataStr);
  downloadAnchor.setAttribute('download', `Eca_Food_Diary_Backup_${new Date().toISOString().slice(0, 10)}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
};

export const importDataFromJSON = (jsonString: string): boolean => {
  try {
    const parsed = JSON.parse(jsonString);
    if (parsed.entries && Array.isArray(parsed.entries)) {
      saveEntries(parsed.entries);
    }
    if (parsed.wishlists && Array.isArray(parsed.wishlists)) {
      saveWishlists(parsed.wishlists);
    }
    if (parsed.loveNote) {
      saveLoveNote(parsed.loveNote);
    }
    return true;
  } catch (err) {
    console.error('Import failed', err);
    return false;
  }
};
