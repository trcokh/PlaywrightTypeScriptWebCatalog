import type { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class EmailVerificationPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get imgLogo(): Locator {
    return this.page.locator('//a[@title="WebCatalog"]');
  }

  get txtMessage(): Locator {
    return this.page.locator("//h2");
  }

  async clickImgLogo() {
    await this.click(this.imgLogo);
  }

  async getTextMessage(): Promise<string> {
    return await this.waitForNonEmptyText(this.txtMessage);
  }
}
