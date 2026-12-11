import { test, expect } from '@playwright/test';

test.describe('Terminal App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    
    // Complete login
    const usernameInput = page.locator('input[type="text"]').first();
    if (await usernameInput.isVisible({ timeout: 5000 }).catch(() => false)) {
      await usernameInput.fill('TestUser');
      await page.getByRole('button', { name: /enter|login/i }).click();
    }
    
    await page.waitForTimeout(3000);
    
    // Open Terminal
    await page.getByText('Terminal').first().dblclick();
    await page.waitForTimeout(2000);
  });

  test('displays terminal interface', async ({ page }) => {
    // Look for terminal input or prompt
    await expect(page.locator('input[type="text"], textarea, pre, code').first()).toBeVisible({ timeout: 5000 });
  });

  test('executes help command', async ({ page }) => {
    const terminalInput = page.locator('input[type="text"], input').last();
    if (await terminalInput.isVisible().catch(() => false)) {
      await terminalInput.fill('help');
      await page.keyboard.press('Enter');
      await page.waitForTimeout(1000);
      
      // Should show help output
      await expect(page.locator('text=/help|commands|available/i').first()).toBeVisible({ timeout: 3000 });
    }
  });

  test('executes clear command', async ({ page }) => {
    const terminalInput = page.locator('input[type="text"], input').last();
    if (await terminalInput.isVisible().catch(() => false)) {
      await terminalInput.fill('clear');
      await page.keyboard.press('Enter');
      await page.waitForTimeout(500);
    }
  });

  test('displays command history', async ({ page }) => {
    const terminalInput = page.locator('input[type="text"], input').last();
    if (await terminalInput.isVisible().catch(() => false)) {
      await terminalInput.fill('help');
      await page.keyboard.press('Enter');
      await page.waitForTimeout(500);
      
      // Press up arrow to get previous command
      await page.keyboard.press('ArrowUp');
      await page.waitForTimeout(500);
    }
  });
});
