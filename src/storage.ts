import { Data } from "./data";
export function draft(
  action: "put" | "get" | "delete",
  d?: Data,
): Promise<Data | undefined> {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open("marathit-invitations", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("drafts");
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const tx = db.transaction(
        "drafts",
        action === "get" ? "readonly" : "readwrite",
      );
      const store = tx.objectStore("drafts");
      const req =
        action === "put"
          ? store.put(d, "current")
          : action === "get"
            ? store.get("current")
            : store.delete("current");
      tx.oncomplete = () => {
        db.close();
        const saved = action === "get" ? req.result : undefined;
        // Keep earlier drafts editable after retiring the old display font.
        if (saved?.font === "Yatra") saved.font = "SerifDev";
        resolve(saved);
      };
      tx.onabort = () => {
        db.close();
        reject(tx.error);
      };
    };
  });
}
