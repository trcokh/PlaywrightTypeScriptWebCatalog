import { test } from '@playwright/test';

export class Attachments {
    static async attachScreenshot(page: any, name: string = 'Screenshot') {
        const screenshot = await page.screenshot();
        await test.info().attach(name, {
            body: screenshot,
            contentType: 'image/png',
        });
    }
}
