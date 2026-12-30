import { useEffect, useState } from 'react';

const DB_NAME = 'sharpbrain_media_db';
const STORE_NAME = 'media';
const IDB_PREFIX = 'idb://';

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable in this browser.'));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Failed to open media database.'));
  });
}

export function isIndexedDbMediaRef(value?: string): boolean {
  return Boolean(value && value.startsWith(IDB_PREFIX));
}

export async function saveMediaFile(file: File, prefix = 'media'): Promise<string> {
  const id = `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  const db = await openMediaDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(file, id);
    tx.oncomplete = () => resolve(`${IDB_PREFIX}${id}`);
    tx.onerror = () => reject(tx.error ?? new Error('Failed to save media file.'));
  });
}

export async function deleteMediaRef(ref?: string): Promise<void> {
  if (!isIndexedDbMediaRef(ref) || !ref) return;
  const id = ref.slice(IDB_PREFIX.length);
  const db = await openMediaDb();
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

export async function getMediaBlob(ref: string): Promise<Blob | null> {
  if (!isIndexedDbMediaRef(ref)) return null;
  const id = ref.slice(IDB_PREFIX.length);
  const db = await openMediaDb();
  return new Promise((resolve) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).get(id);
    req.onsuccess = () => resolve((req.result as Blob | undefined) ?? null);
    req.onerror = () => resolve(null);
  });
}

/**
 * Resolves either a standard URL/data URL or an IndexedDB `idb://` media reference
 * into a displayable/playable URL, revoking object URLs automatically on cleanup.
 */
export function useResolvedMediaUrl(ref?: string): string {
  const [resolved, setResolved] = useState<string>(() =>
    ref && !isIndexedDbMediaRef(ref) ? ref : ''
  );

  useEffect(() => {
    if (!ref) {
      setResolved('');
      return;
    }
    if (!isIndexedDbMediaRef(ref)) {
      setResolved(ref);
      return;
    }

    let cancelled = false;
    let objectUrl = '';

    getMediaBlob(ref)
      .then((blob) => {
        if (cancelled || !blob) return;
        objectUrl = URL.createObjectURL(blob);
        setResolved(objectUrl);
      })
      .catch(() => {
        if (!cancelled) setResolved('');
      });

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [ref]);

  return resolved;
}
