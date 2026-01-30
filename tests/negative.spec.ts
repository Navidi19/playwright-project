import { test, expect } from '@playwright/test';
import { negativeSentences } from './testData';

test.describe('Negative Functional Tests - Singlish to Sinhala', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
  });

  for (const sentence of negativeSentences) {
    test(`Negative input handling: ${sentence}`, async ({ page }) => {

      const inputBox = page.locator('textarea');
      const outputBox = page.locator('div.w-full.h-80.rounded-lg.ring-1.whitespace-pre-wrap.overflow-y-auto');

      await inputBox.fill('');
      await inputBox.type(sentence, { delay: 40 });

      await page.waitForTimeout(800);

      const outputText = (await outputBox.textContent())?.trim() || '';

      expect(outputText.length).toBe(0);

      console.log(`NEG Input: ${sentence}`);
      console.log(`NEG Output: ${outputText}`);
    });
  }

});
