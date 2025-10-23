import { test } from '@playwright/test';
import { Attachments } from './attachments';

export class StepHelper {
  static async runStep(name: string, page: any, stepFn: () => Promise<void>) {
    await test.step(name, async () => {
      try {
        await stepFn();
      } finally {
        await Attachments.attachScreenshot(page, `${name} - Screenshot`);
      }
    });
  }
}