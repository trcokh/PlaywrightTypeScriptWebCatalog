import type { Page, Locator } from "@playwright/test";

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  protected async click(locator: Locator): Promise<void> {
    try {
      await locator.click();
    } catch (error) {
      console.error("Failed to click element", error);
      throw error;
    }
  }

  protected async fill(
    locator: Locator,
    textToType: string,
    timeout = 10000
  ): Promise<void> {
    const start = Date.now();
    while (Date.now() - start < timeout) {
      try {
        await locator.fill(textToType);
        await this.page.waitForTimeout(1500);
        const handle = await locator.elementHandle();
        if (!handle) throw new Error('Element handle not found for locator');
        const isUpdated = await this.page.evaluate(
          ({ el, expected }) => {
            const text = el?.textContent?.trim() ?? '';
            const value = (el as HTMLInputElement)?.value?.trim() ?? '';
            return text === expected.trim() || value === expected.trim();
          },
          { el: handle, expected: textToType }
        );
        if (isUpdated) return;
      } catch {
      }
    }
    throw new Error(`Timeout: text did not update to '${textToType}' after ${timeout}ms`);
  }

  protected async getText(locator: Locator): Promise<string> {
    try {
      return (await locator.textContent()) ?? "";
    } catch (error) {
      console.error("Failed to get text from element", error);
      throw error;
    }
  }

  protected async getAttribute(
    locator: Locator,
    attribute: string
  ): Promise<string | null> {
    try {
      const handle = await locator.elementHandle();
      await this.page.waitForFunction(
        ({ el, attr }) => {
          const val = el?.getAttribute(attr);
          return typeof val === "string" && val.trim().length > 0;
        },
        { el: handle, attr: attribute }
      );
      const value = await locator.getAttribute(attribute);
      return value?.trim() || null;
    } catch (error) {
      console.error(
        `Failed to get attribute '${attribute}' from element`,
        error
      );
      throw error;
    }
  }

  protected async waitForNonEmptyText(locator: Locator): Promise<string> {
    try {
      const handle = await locator.elementHandle();
      await this.page.waitForFunction(
        (el) => {
          const text = el?.textContent?.trim() ?? "";
          return text.length > 0;
        },
        handle
      );
      const text = await locator.textContent();
      return text?.trim() ?? "";
    } catch (error) {
      console.error("Failed to get non-empty text from element", error);
      throw error;
    }
  }

  protected async clickRandomElement(locator: Locator): Promise<void> {
    try {
      const count = await locator.count();
      if (count === 0) throw new Error("No elements found for locator");
      const randomIndex = Math.floor(Math.random() * count);
      const randomElement = locator.nth(randomIndex);
      await this.click(randomElement);
    } catch (error) {
      console.error("Failed to click random element", error);
      throw error;
    }
  }

  protected async clickAndWaitForNewTab(locator: Locator): Promise<Page> {
    try {
      const [newTab] = await Promise.all([
        this.page.context().waitForEvent("page"),
        this.click(locator),
      ]);
      await newTab.waitForLoadState("domcontentloaded");
      return newTab;
    } catch (error) {
      console.error("Failed to click and wait for new tab", error);
      throw error;
    }
  }
}