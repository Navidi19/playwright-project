import { test, expect } from '@playwright/test';
import { positiveSentences } from './testData';

test.describe('Positive Functional Tests - Singlish to Sinhala', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
  });

  for (const sentence of positiveSentences) {
    test(`Convert: ${sentence}`, async ({ page }) => {

      const inputBox = page.locator('textarea');
      const outputBox = page.locator('div.w-full.h-80.rounded-lg.ring-1.whitespace-pre-wrap.overflow-y-auto');

      await inputBox.fill('');
      await inputBox.type(sentence, { delay: 40 });

      await page.waitForTimeout(4500);

      await expect(outputBox).not.toBeEmpty();
      
      const outputText = await outputBox.textContent();
      console.log(`Input: ${sentence}`);
      console.log(`Output: ${outputText}`);

      await page.waitForTimeout(500);
    });
  }

});
