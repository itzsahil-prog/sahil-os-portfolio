import { test, expect } from '@playwright/test';

test.describe('Boot and Login Flow', () => {
  test('displays boot screen with animation', async ({ page }) => {
    await page.goto('/');
    
    // Check for boot screen elements
    await expect(page.getByText(/SAHIL OS/i)).toBeVisible({ timeout: 10000 });
    
    // Wait for boot animation to complete
    await page.waitForTimeout(3000);
  });

  test('transitions from boot to login screen', async ({ page }) => {
    await page.goto('/');
    
    // Wait for boot to complete and login screen to appear
    await expect(page.getByRole('textbox', { name: /username/i })).toBeVisible({ timeout: 15000 });
  });

  test('logs in with username', async ({ page }) => {
    await page.goto('/');
    
    // Wait for login screen
    const usernameInput = page.getByRole('textbox', { name: /username/i }).or(page.locator('input[type="text"]').first());
    await usernameInput.waitFor({ state: 'visible', timeout: 15000 });
    
    // Enter username
    await usernameInput.fill('TestUser');
    
    // Click login button
    const loginButton = page.getByRole('button', { name: /enter|login/i });
    await loginButton.click();
    
    // Verify desktop loaded
    await expect(page.locator('text=/Terminal|Contact|About/i').first()).toBeVisible({ timeout: 10000 });
  });

  test('remembers username on reload', async ({ page }) => {
    await page.goto('/');
    
    // Complete login
    const usernameInput = page.getByRole('textbox', { name: /username/i }).or(page.locator('input[type="text"]').first());
    await usernameInput.waitFor({ state: 'visible', timeout: 15000 });
    await usernameInput.fill('TestUser');
    await page.getByRole('button', { name: /enter|login/i }).click();
    
    // Wait for desktop
    await page.waitForTimeout(2000);
    
    // Reload page - should skip login
    await page.reload();
    
    // Should see desktop directly (or boot screen then desktop, not login)
    await expect(page.locator('text=/Terminal|Contact|About/i').first()).toBeVisible({ timeout: 15000 });
  });
});
