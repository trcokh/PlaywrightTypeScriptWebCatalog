import type { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AccountSettingsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get inputName(): Locator {
    return this.page.locator('//input[@name="name"]');
  }

  get btnSelectCountry(): Locator {
    return this.page.locator('//select/preceding-sibling::button[not(@title="Language")]');
  }

  get optionNotSelected(): Locator {
    return this.page.locator('//div[@role="option" and @data-state="unchecked"]');
  }

  get txtSelectedCountry(): Locator {
    return this.page.locator('//select/preceding-sibling::button[not(@title="Language")]/span');
  }

  get inputEmail(): Locator {
    return this.page.locator('//input[@name="email"]');
  }

  get btnUpdate(): Locator {
    return this.page.locator('//button[@type="submit"]');
  }

  get txtSuccessMessage(): Locator {
    return this.page.locator('//li[@tabindex="0"]//div[@data-title]');
  }

  get btnDeleteAccount(): Locator {
    return this.page.locator('//div[@data-slot="card"]//button');
  }

  get btnDeleteAccountConfirm(): Locator {
    return this.page.locator('//div[@role="alertdialog"]//button[2]');
  }

  get btnChoosePicture(): Locator {
    return this.page.locator('#picture');
  }

  get imgProfileAvatar(): Locator {
    return this.page.locator('//img[@data-slot="avatar-image" and not(@alt)]');
  }

  tabLink(tabName: string): Locator {
    return this.page.locator(`//a[contains(@href,'account/${tabName}')]`);
  }

  async clickTabProfile() {
    await this.click(this.tabLink("profile"));
  }

  async clickTabEmailAdress() {
    await this.click(this.tabLink("email"));
  }

  async clickTabTeam() {
    await this.click(this.tabLink("team"));
  }

  async clickTabBilling() {
    await this.click(this.tabLink("billing"));
  }

  async clickTabAccount() {
    await this.click(this.tabLink("account"));
  }

  async enterName(name: string) {
    await this.fill(this.inputName, name);
  }

  async getTextName(): Promise<string> {
    return (await this.getAttribute(this.inputName, "value")) ?? "";
  }

  async clickSelectCountry() {
    await this.click(this.btnSelectCountry);
  }

  async clickOptionNotSelected() {
    await this.clickRandomElement(this.optionNotSelected);
  }

  async getTextSelectedCountry(): Promise<string> {
    return await this.waitForNonEmptyText(this.txtSelectedCountry);
  }

  async enterEmail(email: string) {
    await this.fill(this.inputEmail, email);
  }

  async clickEmailField() {
    await this.click(this.inputEmail);
  }

  async getTextEmail(): Promise<string> {
    return (await this.getAttribute(this.inputEmail, "value")) ?? "";
  }

  async clickBtnUpdate() {
    await this.click(this.btnUpdate);
  }

  async getTextSuccessMessage(): Promise<string> {
    return await this.waitForNonEmptyText(this.txtSuccessMessage);
  }

  async clickBtnDeleteAccount() {
    await this.click(this.btnDeleteAccount);
  }

  async clickBtnDeleteAccountConfirm() {
    await this.click(this.btnDeleteAccountConfirm);
  }

  async uploadPicture(imagePath: string) {
    await this.btnChoosePicture.setInputFiles(imagePath);
  }

  async getProfileAvatarPath(): Promise<string> {
    return (await this.getAttribute(this.imgProfileAvatar, "src")) ?? "";
  }
}
