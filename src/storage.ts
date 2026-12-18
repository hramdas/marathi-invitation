import { eventIds, supports } from "./selection";
import type { Data } from "./data";
export type Entry = { id: string; updated: number; card: Data };
function transaction<T>(
  write: boolean,
  run: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open("marathit-invitations", 2);
    open.onupgradeneeded = (e) => {
      const drafts =
        e.oldVersion === 0
          ? open.result.createObjectStore("drafts")
          : open.transaction!.objectStore("drafts");
      drafts.createIndex("updated", "updated");
    };
    open.onblocked = () =>
      reject(Error("Close other invitation tabs and retry"));
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result,
        tx = db.transaction("drafts", write ? "readwrite" : "readonly");
      tx.onabort = () => reject(tx.error);
      try {
        const req = run(tx.objectStore("drafts"));
        tx.oncomplete = () => resolve(req.result);
      } catch (err) {
        reject(err);
      }
      db.close();
    };
  });
}
// The public gallery only needs to know if a draft exists. Avoid loading
// any photos or personal details until the user opens the editor.
export const hasDraft = async () =>
  Boolean(await transaction(false, (s) => s.count()));
function normalize(value: Data | Entry): Entry {
  const entry: Entry =
    "card" in value ? value : { id: "current", updated: 0, card: value };
  if (entry.card.font === "Yatra") entry.card.font = "SerifDev";
  // Older drafts could pair a wedding illustration with any occasion.
  // Keep the text and uploaded photos while falling back to suitable artwork.
  const card = entry.card;
  if (!supports(card.cat, card.id) && eventIds[card.cat]) {
    entry.card = { ...card, id: eventIds[card.cat][0], shifts: {} };
  }
  return entry;
}
export async function latest() {
  const cursor = await transaction(false, (s) =>
    s.index("updated").openCursor(null, "prev"),
  );
  if (cursor) return normalize(cursor.value);
  const legacy = await transaction(false, (s) => s.get("current"));
  return legacy ? normalize(legacy) : undefined;
}
export async function entries(): Promise<Entry[]> {
  const values = await transaction(false, (s) => s.getAll());
  return values.map(normalize).sort((a, b) => b.updated - a.updated);
}
export const removeDraft = (id: string) =>
  transaction(true, (s) => s.delete(id));
export async function readEntry(id: string, updated: number) {
  const value = await transaction<Data | Entry | undefined>(false, (s) =>
    s.get(id),
  );
  if (value) {
    const item = normalize(value);
    if (item.updated === updated) return item.card;
  }
}
export async function draft(
  action: "put" | "get" | "delete" | "auto",
  data?: Data,
  onSave?: (id: string, updated: number) => void,
): Promise<Data | undefined> {
  if (action === "get" || action === "delete") {
    const item = await latest();
    if (action === "get") return item?.card;
    if (item) await removeDraft(item.id);
  } else if (data) {
    const id = action === "auto" ? "autosave" : crypto.randomUUID();
    const updated = Date.now();
    await transaction(true, (s) => {
      if (action === "put") s.delete("autosave");
      return s.put({ id, card: data, updated }, id);
    });
    onSave?.(id, updated);
  }
}
