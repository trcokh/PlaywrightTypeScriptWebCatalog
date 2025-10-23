import type { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SignUpPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get btnContinueWithEmail(): Locator {
    return this.page.locator('//a[contains(@href, "email")]');
  }

  get inputEmail(): Locator {
    return this.page.locator("#email");
  }

  get btnContinue(): Locator {
    return this.page.locator('//button[@data-slot="button"]');
  }

  get inputOTP(): Locator {
    return this.page.locator("#code");
  }

  get btnSignIn(): Locator {
    return this.page.locator('//button[@data-slot="button"]');
  }

  get lnkSignIn(): Locator {
    return this.page.locator(
      '//a[contains(@href, "login") and not(contains(@href, "login-with"))]'
    );
  }

  get imgLogo(): Locator {
    return this.page.locator('//a[@title="WebCatalog"]');
  }

  async clickImgLogo() {
    await this.click(this.imgLogo);
  }

  async clickBtnContinueWithEmail() {
    await this.click(this.btnContinueWithEmail);
  }

  async enterEmail(email: string) {
    await this.fill(this.inputEmail, email);
  }

  async clickBtnContinue() {
    await this.click(this.btnContinue);
  }

  async enterOTP(otp: string) {
    await this.fill(this.inputOTP, otp);
  }

  async clickSignInLink() {
    await this.click(this.lnkSignIn);
  }
}
