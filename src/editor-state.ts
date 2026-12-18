import type { Data } from "./data";
import { readEntry } from "./storage";

// Keep only routing metadata and a reference to the exact saved draft in history.
// A pasted link opens the sample, never somebody else's latest autosave.
export type EditorEntry = {
  editor: true;
  key: string;
  id: number;
  en: boolean;
  preview: boolean;
  cover: boolean;
  back: boolean;
  panel?: string;
  view?: boolean;
  savedId?: string;
  updated?: number;
  pending?: boolean;
};
export function updateEntry(entry: EditorEntry, patch: Partial<EditorEntry>) {
  const current = history.state as EditorEntry | null;
  if (current?.key !== entry.key) return;
  const next = { ...current, ...patch, pending: false };
  history.replaceState(next, "", "#editor-" + next.id);
}
const buffer = "patrika-reload";
// IndexedDB transactions started on pagehide may be cancelled by the browser.
// Bridge that final unsaved edit only in this tab, never in the shareable URL.
export function bufferPending(entry: EditorEntry, card: Data) {
  try {
    sessionStorage.setItem(buffer, JSON.stringify({ key: entry.key, card }));
  } catch {
    /* Large photos can exceed session storage. Use the saved draft. */
  }
}
export async function resumeCard(entry: EditorEntry) {
  try {
    const value = sessionStorage.getItem(buffer);
    if (value) {
      sessionStorage.removeItem(buffer);
      const item = JSON.parse(value);
      if (item.key === entry.key && item.card.id === entry.id) {
        entry.pending = true;
        return item.card as Data;
      }
    }
  } catch {}
  if (entry.savedId && entry.updated !== undefined) {
    const card = await readEntry(entry.savedId, entry.updated).catch(
      () => undefined,
    );
    if (card?.id === entry.id) return card;
  }
}
