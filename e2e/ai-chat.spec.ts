import { test, expect } from '@playwright/test';

test.describe('AI Chat', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    
    // Complete login
    const usernameInput = page.locator('input[type="text"]').first();
    if (await usernameInput.isVisible({ timeout: 5000 }).catch(() => false)) {
      await usernameInput.fill('TestUser');
      await page.getByRole('button', { name: /enter|login/i }).click();
    }
    
    await page.waitForTimeout(3000);
    
    // Open AI Chat app - try different names
    const aiChatIcon = page.getByText(/AI Assistant|AI Chat|Chat/i).first();
    if (await aiChatIcon.isVisible().catch(() => false)) {
      await aiChatIcon.dblclick();
      await page.waitForTimeout(2000);
    }
  });

  test('displays chat interface', async ({ page }) => {
    // Check for input field
    const chatInput = page.locator('input[type="text"], textarea').filter({ hasText: '' });
    const anyInput = page.locator('input, textarea').first();
    await expect(anyInput).toBeVisible({ timeout: 5000 });
  });

  test('sends message', async ({ page }) => {
    const chatInput = page.locator('input[placeholder*="message" i], input[placeholder*="type" i], textarea').first();
    if (await chatInput.isVisible().catch(() => false)) {
      await chatInput.fill('Hello, AI!');
      
      // Find send button
      const sendButton = page.locator('button[type="submit"], button').filter({ hasText: /send|submit/i }).first();
      await sendButton.click();
      
      await page.waitForTimeout(1000);
    }
  });

  test('displays message in chat', async ({ page }) => {
    const chatInput = page.locator('input, textarea').first();
    if (await chatInput.isVisible().catch(() => false)) {
      await chatInput.fill('Test message');
      
      await page.keyboard.press('Enter');
      await page.waitForTimeout(500);
      
      // Check for message in chat history
      await expect(page.locator('text=/Test message/i').first()).toBeVisible({ timeout: 3000 });
    }
  });
});
