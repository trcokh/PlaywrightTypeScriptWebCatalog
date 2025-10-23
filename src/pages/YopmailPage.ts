import { expect } from "@playwright/test";
import type { Page, BrowserContext, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class YopmailPage extends BasePage {
  readonly context: BrowserContext;
  readonly appPage: Page;
  yopmailPage?: Page;

  constructor(appPage: Page) {
    super(appPage);
    this.appPage = appPage;
    this.context = appPage.context();
  }

  get inboxFrame() {
    return this.yopmailPage?.frameLocator("#ifinbox");
  }

  get mailFrame() {
    return this.yopmailPage?.frameLocator("#ifmail");
  }

  get btnRefresh(): Locator | undefined {
    return this.yopmailPage?.locator("#refresh");
  }

  get mails(): Locator | undefined {
    return this.inboxFrame?.locator("div.m");
  }

  get mailBody(): Locator | undefined {
    return this.mailFrame?.locator("#mail");
  }

  get verifyEmailLink(): Locator | undefined {
    return this.mailFrame?.locator('//a[contains(@href,"auth-api.webcatalog")]');
  }

  async goToYopmailInbox(email: string): Promise<void> {
    this.yopmailPage = this.page;
    await this.yopmailPage.goto(`https://yopmail.com/?login=${email}`);
  }

  async openYopmailTab(email: string): Promise<Page> {
    this.yopmailPage = await this.context.newPage();
    await this.yopmailPage.goto(`https://yopmail.com/?login=${email}`);
    return this.yopmailPage;
  }

  async closeYopmailTab() {
    await this.yopmailPage?.close();
    await this.appPage.bringToFront();
  }

  async openLatestMail(timeout = 30000): Promise<void> {
    if (!this.btnRefresh) throw new Error("Refresh button not found");
    if (!this.mails) throw new Error("Inbox mails not found");

    const start = Date.now();
    while (Date.now() - start < timeout) {
      await this.click(this.btnRefresh);

      const count = await this.mails.count();
      if (count > 0) {
        const firstMail = this.mails.first();
        await expect(firstMail).toBeVisible();
        await this.click(firstMail);
        return;
      }
      await this.page.waitForTimeout(2000);
    }

    throw new Error(`Timeout: No mail found in inbox after ${timeout}ms`);
  }

  async getLatestOtp(): Promise<string> {
    if (!this.mailBody) throw new Error("Mail body not found");
    const body = await this.getText(this.mailBody);
    if (!body) throw new Error("Mail body is empty");

    const otpMatch =
      body.match(/(?:code|otp)[^\d]*(\d{6})/i) || body.match(/\b\d{6}\b/);
    if (otpMatch) return otpMatch[1] || otpMatch[0];

    throw new Error(`No 6-digit OTP found in email body: ${body}`);
  }

  async getVerifyEmailHref(): Promise<string | null> {
    if (!this.verifyEmailLink) throw new Error("Verify email link not found");
    return await this.getAttribute(this.verifyEmailLink, "href");
  }

  async clickVerifyEmailLinkAndOpenTab(): Promise<Page> {
    if (!this.verifyEmailLink) throw new Error("Verify email link not found");
    return await this.clickAndWaitForNewTab(this.verifyEmailLink);
  }

  generateRandomYopMail(): string {
    return `playwright_typescript_${Math.random().toString(36).substring(2, 12)}@yopmail.com`;
  }
}
