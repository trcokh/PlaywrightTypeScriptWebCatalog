import type { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get imgLogo(): Locator {
    return this.page.locator('//a[@aria-label="Home"]');
  }

  get btnSignIn(): Locator {
    return this.page.locator('//header//button[@data-slot="button"][1]');
  }

  get btnSubmitNewApp(): Locator {
    return this.page.locator('//a[contains(@href,"submit")]');
  }

  get btnAvatarMenu(): Locator {
    return this.page.locator('//span[@data-slot="avatar"]//ancestor::button');
  }

  get txtAccountName(): Locator {
    return this.page.locator('//div[@data-slot="dropdown-menu-content"]//p[2]');
  }

  get btnAccountSettings(): Locator {
    return this.page.locator('//a[@data-slot="dropdown-menu-item"]');
  }

  get btnLogout(): Locator {
    return this.page.locator('//button[@data-slot="dropdown-menu-item"]');
  }

  async clickImgLogo() {
    await this.click(this.imgLogo);
  }

  async clickBtnSignIn() {
    await this.click(this.btnSignIn);
  }

  async clickBtnSubmitNewApp() {
    await this.click(this.btnSubmitNewApp);
  }

  async clickBtnAvatarMenu() {
    await this.click(this.btnAvatarMenu);
  }

  async getTextAccountName(): Promise<string> {
    return await this.getText(this.txtAccountName);
  }

  async clickBtnAccountSettings() {
    await this.click(this.btnAccountSettings);
  }

  async clickBtnLogout() {
    await this.click(this.btnLogout);
  }

}
