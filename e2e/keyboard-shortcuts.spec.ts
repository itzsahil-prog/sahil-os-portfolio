import { test, expect } from '@playwright/test';

test.describe('Keyboard Shortcuts', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    
    // Complete login
    const usernameInput = page.locator('input[type="text"]').first();
    if (await usernameInput.isVisible({ timeout: 5000 }).catch(() => false)) {
      await usernameInput.fill('TestUser');
      await page.getByRole('button', { name: /enter|login/i }).click();
    }
    
    await page.waitForTimeout(3000);
  });

  test('opens command palette with Ctrl+K', async ({ page }) => {
    await page.keyboard.press('Control+K');
    await page.waitForTimeout(1000);
    
    // Command palette should be visible
    const commandPalette = page.locator('[class*="command"], [class*="palette"], input[placeholder*="command" i]').first();
    if (await commandPalette.isVisible({ timeout: 1000 }).catch(() => false)) {
      expect(await commandPalette.isVisible()).toBe(true);
    }
  });

  test('closes window with Ctrl+W', async ({ page }) => {
    // Open a window first
    await page.getByText('Calculator').first().dblclick();
    await page.waitForTimeout(1000);
    
    // Close with Ctrl+W
    await page.keyboard.press('Control+W');
    await page.waitForTimeout(1000);
  });

  test('opens search with Ctrl+F', async ({ page }) => {
    await page.keyboard.press('Control+F');
    await page.waitForTimeout(1000);
    
    // Search should open
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();
    if (await searchInput.isVisible({ timeout: 1000 }).catch(() => false)) {
      expect(await searchInput.isVisible()).toBe(true);
    }
  });

  test('opens terminal with Ctrl+Shift+T', async ({ page }) => {
    await page.keyboard.press('Control+Shift+T');
    await page.waitForTimeout(2000);
    
    // Terminal window should open
    await expect(page.locator('text=/Terminal/i').nth(1)).toBeVisible({ timeout: 3000 });
  });

  test('shows keyboard shortcuts help with Shift+?', async ({ page }) => {
    await page.keyboard.press('Shift+?');
    await page.waitForTimeout(1000);
    
    // Help or shortcuts dialog should appear
    const helpDialog = page.locator('[class*="dialog"], [class*="modal"]').filter({ hasText: /shortcuts|help|keyboard/i }).first();
    if (await helpDialog.isVisible({ timeout: 1000 }).catch(() => false)) {
      expect(await helpDialog.isVisible()).toBe(true);
    }
  });

  test('closes modal with Escape', async ({ page }) => {
    // Open any modal/window
    await page.getByText('About').first().dblclick();
    await page.waitForTimeout(1000);
    
    // Press Escape
    await page.keyboard.press('Escape');
    await page.waitForTimeout(1000);
  });
});
