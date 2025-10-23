import { StorageStateManager } from './StorageStateManager';

export default async function globalTeardown() {
  const storage = new StorageStateManager();
  storage.delete();
}
