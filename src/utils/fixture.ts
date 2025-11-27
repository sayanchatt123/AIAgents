import { Browser, BrowserContext, Page } from '@playwright/test';
import { chromium } from '@playwright/test';

let browser: Browser;
let context: BrowserContext;
let page: Page;

export async function initializeTest() {
  browser = await chromium.launch();
  context = await browser.newContext();
  page = await context.newPage();
  return page;
}

export async function getPage(): Promise<Page> {
  return page;
}

export async function closeBrowser() {
  await page.close();
  await context.close();
  await browser.close();
}

export function getBrowser(): Browser {
  return browser;
}

export function getContext(): BrowserContext {
  return context;
}
