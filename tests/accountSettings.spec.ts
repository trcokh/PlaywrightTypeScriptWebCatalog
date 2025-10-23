import { test } from "../src/utils/fixtures/signupFixture";
import { expect } from "@playwright/test";
import { EmailVerificationPage } from "../src/pages/EmailVerificationPage";
import { StepHelper } from "../src/utils/stepHelper";

test.describe.parallel("Account Settings Tests", () => {
  test.beforeEach(async ({ signUp, homePage, page }) => {
    await StepHelper.runStep("Pre-condition: Sign up", page, async () => {
      await signUp;
    });

    await StepHelper.runStep("Pre-condition: Navigate to Account Settings page", page, async () => {
      await homePage.clickBtnAvatarMenu();
      await homePage.clickBtnAccountSettings();
    });
  });

  test("AS01 - Update Account Name", async ({ accountSettingsPage, page }) => {
    await StepHelper.runStep("Step 1: Click 'Profile' tab", page, async () => {
      await accountSettingsPage.clickTabProfile();
    });

    await StepHelper.runStep("Step 2: Input data to 'Name' field", page, async () => {
      await accountSettingsPage.enterName("UpdateAccountName");
    });

    await StepHelper.runStep("Step 3: Click 'Update' button", page, async () => {
      await accountSettingsPage.clickBtnUpdate();
    });

    await StepHelper.runStep("Step 4: Verify success message", page, async () => {
      await expect.soft(accountSettingsPage.txtSuccessMessage).toHaveText("Updated successfully!");
    });

    await StepHelper.runStep("Step 5: Reload page and verify updated name", page, async () => {
      await page.reload();
      expect(await accountSettingsPage.getTextName()).toBe("UpdateAccountName");
    });
  });

  test("AS02 - Update Account Country", async ({ accountSettingsPage, page }) => {
    let oldSelectedOption: string;
    let newSelectedOption: string;

    await StepHelper.runStep("Step 1: Click 'Profile' tab", page, async () => {
      await accountSettingsPage.clickTabProfile();
    });

    await StepHelper.runStep("Step 2: Input name", page, async () => {
      await accountSettingsPage.enterName("UpdateAccountName");
    });

    await StepHelper.runStep("Step 3: Get current selected country", page, async () => {
      oldSelectedOption = await accountSettingsPage.getTextSelectedCountry();
    });

    await StepHelper.runStep("Step 4: Open and change country dropdown", page, async () => {
      await accountSettingsPage.clickSelectCountry();
      await accountSettingsPage.clickOptionNotSelected();
    });

    await StepHelper.runStep("Step 5: Verify country changed", page, async () => {
      await expect(accountSettingsPage.txtSelectedCountry).not.toHaveText(oldSelectedOption);
      newSelectedOption = await accountSettingsPage.getTextSelectedCountry();
    });

    await StepHelper.runStep("Step 6: Click 'Update' button", page, async () => {
      await accountSettingsPage.clickBtnUpdate();
    });

    await StepHelper.runStep("Step 7: Verify success message", page, async () => {
      await expect.soft(accountSettingsPage.txtSuccessMessage).toHaveText("Updated successfully!");
    });

    await StepHelper.runStep("Step 8: Reload page and verify country", page, async () => {
      await page.reload();
      await expect(accountSettingsPage.txtSelectedCountry).toHaveText(newSelectedOption);
    });
  });

  test.skip("AS03 - Update Account Email", async ({ accountSettingsPage, yopmailPage, page }) => {
    let oldEmail: string;
    let newEmail: string;

    await StepHelper.runStep("Step 1: Click 'Email address' tab", page, async () => {
      await accountSettingsPage.clickTabEmailAdress();
    });

    await StepHelper.runStep("Step 2: Enter new email", page, async () => {
      oldEmail = await accountSettingsPage.getTextEmail();
      newEmail = yopmailPage.generateRandomYopMail();
      await accountSettingsPage.enterEmail(newEmail);
    });

    await StepHelper.runStep("Step 3: Click 'Update' button", page, async () => {
      await accountSettingsPage.clickBtnUpdate();
    });

    await StepHelper.runStep("Step 4: Verify confirmation message", page, async () => {
      await expect.soft(accountSettingsPage.txtSuccessMessage).toHaveText(
        "A confirmation message has been sent to the new email address. Please follow the instructions in the message to continue."
      );
    });

    await StepHelper.runStep("Step 5: Open Yopmail and verify email", page, async () => {
      await yopmailPage.openYopmailTab(newEmail);
      await yopmailPage.openLatestMail();
      const emailVerificationPage = new EmailVerificationPage(
        await yopmailPage.clickVerifyEmailLinkAndOpenTab()
      );
      await expect.soft(emailVerificationPage.txtMessage).toHaveText(
        "Your email address has been changed successfully!"
      );
      await yopmailPage.closeYopmailTab();
    });

    await StepHelper.runStep("Step 6: Reload page and verify email updated", page, async () => {
      await page.reload();
      await expect(accountSettingsPage.getTextEmail()).not.toBe(oldEmail);
      expect(await accountSettingsPage.getTextEmail()).toBe(newEmail);
    });
  });

  test.skip("AS04 - Update Email Without Changing", async ({ accountSettingsPage, page }) => {
    await StepHelper.runStep("Step 1: Click 'Email address' tab", page, async () => {
      await accountSettingsPage.clickTabEmailAdress();
    });

    await StepHelper.runStep("Step 2: Click email field without modifying", page, async () => {
      await accountSettingsPage.clickEmailField();
    });

    await StepHelper.runStep("Step 3: Verify 'Update' button is disabled", page, async () => {
      await expect(accountSettingsPage.btnUpdate).not.toBeEnabled();
    });
  });

  test.skip("AS05 - Delete Account", async ({ accountSettingsPage, signUpPage, page }) => {
    await StepHelper.runStep("Step 1: Click 'Account' tab", page, async () => {
      await accountSettingsPage.clickTabAccount();
    });

    await StepHelper.runStep("Step 2: Click 'Delete account' button", page, async () => {
      await accountSettingsPage.clickBtnDeleteAccount();
    });

    await StepHelper.runStep("Step 3: Confirm account deletion", page, async () => {
      await accountSettingsPage.clickBtnDeleteAccountConfirm();
    });

    await StepHelper.runStep("Step 4: Verify redirected to signup page", page, async () => {
      await expect(signUpPage.imgLogo).toBeInViewport();
      await signUpPage.clickImgLogo();
    });
  });
});