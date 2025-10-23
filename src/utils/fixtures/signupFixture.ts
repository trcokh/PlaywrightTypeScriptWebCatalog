import { test as baseFixture } from './baseFixture';
import { expect } from "@playwright/test";
import { StorageStateManager } from '../StorageStateManager';

type SignUpFixture = {
  signUp: void;
};

const storage = new StorageStateManager();

export const test = baseFixture.extend<SignUpFixture>({
  signUp: async ({ page, homePage, signUpPage, yopmailPage }, use) => {
    if (storage.isValid()) {
      await page.context().addCookies([]);
      await page.context().storageState({ path: storage.getPath() });
      await page.goto('/');
      await use();
      return;
    }

    await page.goto('/');
    await homePage.clickBtnSignIn();
    await signUpPage.clickBtnContinueWithEmail();

    const email = yopmailPage.generateRandomYopMail();
    await signUpPage.enterEmail(email);
    await signUpPage.clickBtnContinue();

    await yopmailPage.openYopmailTab(email);
    await yopmailPage.openLatestMail();
    const otp = await yopmailPage.getLatestOtp();
    await yopmailPage.closeYopmailTab();
    await signUpPage.enterOTP(otp);

    await homePage.clickBtnAvatarMenu();
    await expect(homePage.txtAccountName).toHaveText(email);

    const cookies = await page.context().cookies();
    console.log('Cookies before saving:', cookies);
    await storage.save(page.context());

    await page.reload();
    await use();
  },
});





