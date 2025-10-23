import fs from 'fs';
import path from 'path';
import type { BrowserContext } from '@playwright/test';

export class StorageStateManager {
  private storagePath: string;

  constructor(filename = 'storageState.json') {
    this.storagePath = path.resolve(process.cwd(), filename);
  }

  isAvailable(): boolean {
    return fs.existsSync(this.storagePath);
  }

  isValid(): boolean {
    if (!this.isAvailable()) return false;

    try {
      const state = JSON.parse(fs.readFileSync(this.storagePath, 'utf-8')) as {
        cookies: unknown[];
        origins: {
          origin: string;
          localStorage?: { name: string; value: string }[];
        }[];
      };

      const hasCookies =
        Array.isArray(state.cookies) && state.cookies.length > 0;

      const hasOrigins =
        Array.isArray(state.origins) &&
        state.origins.some(
          (origin) =>
            Array.isArray(origin.localStorage) &&
            origin.localStorage.length > 0
        );

      return hasCookies || hasOrigins;
    } catch {
      return false;
    }
  }

  async save(context: BrowserContext): Promise<void> {
    const tempPath = this.storagePath + '.tmp';
    await context.storageState({ path: tempPath });

    try {
      const state = JSON.parse(fs.readFileSync(tempPath, 'utf-8')) as {
        cookies: unknown[];
        origins: {
          origin: string;
          localStorage?: { name: string; value: string }[];
        }[];
      };

      const hasCookies =
        Array.isArray(state.cookies) && state.cookies.length > 0;

      const hasOrigins =
        Array.isArray(state.origins) &&
        state.origins.some(
          (origin) =>
            Array.isArray(origin.localStorage) &&
            origin.localStorage.length > 0
        );

      if (hasCookies || hasOrigins) {
        if (fs.existsSync(this.storagePath)) {
          fs.unlinkSync(this.storagePath);
        }
        fs.renameSync(tempPath, this.storagePath);
      } else {
        fs.unlinkSync(tempPath);
      }
    } catch (err) {
      if (fs.existsSync(tempPath)) {
        fs.unlinkSync(tempPath);
      }
    }
  }

  delete(): void {
    if (this.isAvailable()) {
      fs.unlinkSync(this.storagePath);
    }
  }

  getPath(): string {
    return this.storagePath;
  }
}