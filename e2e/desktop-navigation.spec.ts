import { test, expect } from '@playwright/test';

test.describe('Desktop Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    
    // Complete login if needed
    const usernameInput = page.locator('input[type="text"]').first();
    if (await usernameInput.isVisible({ timeout: 5000 }).catch(() => false)) {
      await usernameInput.fill('TestUser');
      await page.getByRole('button', { name: /enter|login/i }).click();
    }
    
    // Wait for desktop
    await page.waitForTimeout(3000);
  });

  test('displays desktop icons', async ({ page }) => {
    await expect(page.getByText('Terminal')).toBeVisible();
    await expect(page.getByText('Contact')).toBeVisible();
    await expect(page.getByText('About')).toBeVisible();
  });

  test('opens app window on double click', async ({ page }) => {
    // Find Terminal icon and double-click
    const terminalIcon = page.getByText('Terminal').first();
    await terminalIcon.dblclick();
    
    // Check for window with Terminal title
    await expect(page.locator('text=/Terminal/i').nth(1)).toBeVisible({ timeout: 5000 });
  });

  test('displays taskbar at bottom', async ({ page }) => {
    // Look for taskbar indicators
    const taskbar = page.locator('[class*="glass-morphism"]').filter({ hasText: /Calculator|Settings|Clock/i }).first();
    await expect(taskbar).toBeVisible();
  });

  test('opens app from taskbar', async ({ page }) => {
    // Find taskbar button (look for icon buttons)
    const taskbarButtons = page.locator('button').filter({ has: page.locator('svg') });
    const firstButton = taskbarButtons.first();
    await firstButton.click();
    
    // A window should open
    await page.waitForTimeout(1000);
  });

  test('handles mobile app drawer', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.reload();
    await page.waitForTimeout(3000);
    
    // Look for "All Apps" button
    const allAppsButton = page.getByText('All Apps');
    if (await allAppsButton.isVisible().catch(() => false)) {
      await allAppsButton.click();
      
      // Drawer should open
      await expect(page.getByText('Terminal')).toBeVisible();
    }
  });
});
