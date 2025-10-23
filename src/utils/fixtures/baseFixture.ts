import { test as baseTest } from "@playwright/test";
import { HomePage } from "../../pages/HomePage";
import { SignUpPage } from "../../pages/SignUpPage";
import { AccountSettingsPage } from "../../pages/AccountSettingsPage";
import { YopmailPage } from "../../pages/YopmailPage";

type BaseFixtures = {
  homePage: HomePage;
  signUpPage: SignUpPage;
  accountSettingsPage: AccountSettingsPage;
  yopmailPage: YopmailPage;
};

export const test = baseTest.extend<BaseFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  signUpPage: async ({ page }, use) => {
    await use(new SignUpPage(page));
  },
  accountSettingsPage: async ({ page }, use) => {
    await use(new AccountSettingsPage(page));
  },
  yopmailPage: async ({ page }, use) => {
    await use(new YopmailPage(page));
  },
});