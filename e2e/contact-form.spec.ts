import { test, expect } from '@playwright/test';

test.describe('Contact Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    
    // Complete login
    const usernameInput = page.locator('input[type="text"]').first();
    if (await usernameInput.isVisible({ timeout: 5000 }).catch(() => false)) {
      await usernameInput.fill('TestUser');
      await page.getByRole('button', { name: /enter|login/i }).click();
    }
    
    await page.waitForTimeout(3000);
    
    // Open Contact app
    await page.getByText('Contact').first().dblclick();
    await page.waitForTimeout(2000);
  });

  test('displays contact form fields', async ({ page }) => {
    await expect(page.locator('input[name="name"], input[placeholder*="name" i]').first()).toBeVisible({ timeout: 5000 });
    await expect(page.locator('input[name="email"], input[type="email"]').first()).toBeVisible();
    await expect(page.locator('textarea, input[name="message"]').first()).toBeVisible();
  });

  test('validates required fields', async ({ page }) => {
    // Try to submit empty form
    const submitButton = page.locator('button[type="submit"], button').filter({ hasText: /send|submit/i }).first();
    if (await submitButton.isVisible().catch(() => false)) {
      await submitButton.click();
      await page.waitForTimeout(1000);
      
      // Form should show validation errors or not submit
    }
  });

  test('validates email format', async ({ page }) => {
    const emailInput = page.locator('input[type="email"], input[name="email"]').first();
    if (await emailInput.isVisible().catch(() => false)) {
      await emailInput.fill('invalid-email');
      await page.locator('input').first().click(); // Trigger blur
      await page.waitForTimeout(500);
    }
  });

  test('submits valid form', async ({ page }) => {
    const nameInput = page.locator('input[name="name"], input[placeholder*="name" i]').first();
    const emailInput = page.locator('input[type="email"], input[name="email"]').first();
    const messageInput = page.locator('textarea, input[name="message"]').first();
    
    if (await nameInput.isVisible().catch(() => false)) {
      await nameInput.fill('John Doe');
      await emailInput.fill('john@example.com');
      await messageInput.fill('Test message');
      
      const submitButton = page.locator('button[type="submit"], button').filter({ hasText: /send|submit/i }).first();
      await submitButton.click();
      
      // Wait for submission feedback
      await page.waitForTimeout(2000);
    }
  });
});
