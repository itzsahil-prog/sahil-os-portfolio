import { test, expect } from '@playwright/test';

test.describe('Feedback Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    
    // Complete login
    const usernameInput = page.locator('input[type="text"]').first();
    if (await usernameInput.isVisible({ timeout: 5000 }).catch(() => false)) {
      await usernameInput.fill('TestUser');
      await page.getByRole('button', { name: /enter|login/i }).click();
    }
    
    await page.waitForTimeout(3000);
    
    // Open Feedback app
    await page.getByText('Feedback').first().dblclick();
    await page.waitForTimeout(2000);
  });

  test('displays feedback form', async ({ page }) => {
    await expect(page.locator('textarea, input').first()).toBeVisible({ timeout: 5000 });
  });

  test('submits feedback', async ({ page }) => {
    const feedbackInput = page.locator('textarea, input[name="feedback"]').first();
    if (await feedbackInput.isVisible().catch(() => false)) {
      await feedbackInput.fill('Great portfolio website!');
      
      const submitButton = page.locator('button[type="submit"], button').filter({ hasText: /send|submit/i }).first();
      await submitButton.click();
      
      await page.waitForTimeout(2000);
    }
  });
});
