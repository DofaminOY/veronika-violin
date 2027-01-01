// SQLite deployment uses one API process. Serialize short check-and-write
// operations to avoid interleaving document saves, publication and file deletion.
let tail: Promise<unknown> = Promise.resolve();
export function withMutationLock<T>(action: () => Promise<T>): Promise<T> {
  const result = tail.then(action);
  tail = result.then(
    () => undefined,
    () => undefined,
  );
  return result;
}
