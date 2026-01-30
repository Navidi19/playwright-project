import { test, expect } from '@playwright/test';

test.describe('UI Tests - Sinhala Translator', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    await page.waitForLoadState('networkidle');
  });

  test('UI: Page loads and displays translator interface', async ({ page }) => {
    // Check input textarea exists and is visible
    const inputBox = page.locator('textarea').first();
    await expect(inputBox).toBeVisible();

    // Check output div exists and is visible
    const outputBox = page.locator('div.w-full.h-80.rounded-lg.ring-1.whitespace-pre-wrap.overflow-y-auto');
    await expect(outputBox).toBeVisible();

    // Test input is editable
    await inputBox.fill('');
    await inputBox.type('mama dhaen kaeema kanavaa', { delay: 30 });
    const inputValue = await inputBox.inputValue();
    expect(inputValue).toBe('mama dhaen kaeema kanavaa');

    // Wait for translation
    await page.waitForTimeout(2000);

    console.log('✅ UI test passed: All elements visible and functional');
  });

});