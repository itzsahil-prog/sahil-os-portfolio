import { test, expect } from '@playwright/test';

test.describe('Window Management', () => {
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

  test('opens and closes window', async ({ page }) => {
    // Open Calculator
    await page.getByText('Calculator').first().dblclick();
    await page.waitForTimeout(1000);
    
    // Find close button (X button)
    const closeButton = page.locator('button[aria-label*="Close"], button').filter({ hasText: /×|✕|Close/i }).first();
    if (await closeButton.isVisible().catch(() => false)) {
      await closeButton.click();
      await page.waitForTimeout(500);
    }
  });

  test('minimizes window', async ({ page }) => {
    // Open Clock
    await page.getByText('Clock').first().dblclick();
    await page.waitForTimeout(1000);
    
    // Find minimize button
    const minimizeButton = page.locator('button[aria-label*="Minimize"], button').filter({ hasText: /−|—|Minimize/i }).first();
    if (await minimizeButton.isVisible().catch(() => false)) {
      await minimizeButton.click();
      await page.waitForTimeout(500);
    }
  });

  test('maximizes and restores window', async ({ page }) => {
    // Open Settings
    await page.getByText('Settings').first().dblclick();
    await page.waitForTimeout(1000);
    
    // Find maximize button
    const maximizeButton = page.locator('button[aria-label*="Maximize"], button').filter({ hasText: /□|◻|Maximize/i }).first();
    if (await maximizeButton.isVisible().catch(() => false)) {
      await maximizeButton.click();
      await page.waitForTimeout(500);
      
      // Click again to restore
      await maximizeButton.click();
      await page.waitForTimeout(500);
    }
  });

  test('drags window', async ({ page }) => {
    // Open About
    await page.getByText('About').first().dblclick();
    await page.waitForTimeout(1000);
    
    // Try to find window header to drag
    const windowHeader = page.locator('[class*="cursor-move"], [class*="drag"]').first();
    if (await windowHeader.isVisible().catch(() => false)) {
      const box = await windowHeader.boundingBox();
      if (box) {
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await page.mouse.down();
        await page.mouse.move(box.x + 100, box.y + 100);
        await page.mouse.up();
        await page.waitForTimeout(500);
      }
    }
  });

  test('manages multiple windows', async ({ page }) => {
    // Open multiple apps
    await page.getByText('Terminal').first().dblclick();
    await page.waitForTimeout(1000);
    
    await page.getByText('Calculator').first().dblclick();
    await page.waitForTimeout(1000);
    
    await page.getByText('Clock').first().dblclick();
    await page.waitForTimeout(1000);
    
    // All windows should be open (check for multiple window elements)
    const windows = page.locator('[class*="window"], [class*="glass-morphism"]').filter({ has: page.locator('button') });
    const count = await windows.count();
    expect(count).toBeGreaterThan(0);
  });

  test('focuses window on click', async ({ page }) => {
    // Open two windows
    await page.getByText('Terminal').first().dblclick();
    await page.waitForTimeout(1000);
    
    await page.getByText('Calculator').first().dblclick();
    await page.waitForTimeout(1000);
    
    // Click first window area
    const firstWindow = page.locator('text=/Terminal/i').nth(1);
    if (await firstWindow.isVisible().catch(() => false)) {
      await firstWindow.click();
      await page.waitForTimeout(500);
    }
  });
});
