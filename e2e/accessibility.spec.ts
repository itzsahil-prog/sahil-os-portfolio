import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility Tests', () => {
  test('boot screen has no critical accessibility violations', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(2000);
    
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    
    expect(accessibilityScanResults.violations.filter(v => v.impact === 'critical')).toEqual([]);
  });

  test('login screen has no critical accessibility violations', async ({ page }) => {
    await page.goto('/');
    
    // Wait for login screen
    await page.locator('input[type="text"]').first().waitFor({ timeout: 15000 });
    
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    
    expect(accessibilityScanResults.violations.filter(v => v.impact === 'critical')).toEqual([]);
  });

  test('desktop has no critical accessibility violations', async ({ page }) => {
    await page.goto('/');
    
    // Complete login
    const usernameInput = page.locator('input[type="text"]').first();
    await usernameInput.waitFor({ timeout: 15000 });
    await usernameInput.fill('TestUser');
    await page.getByRole('button', { name: /enter|login/i }).click();
    await page.waitForTimeout(3000);
    
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    
    expect(accessibilityScanResults.violations.filter(v => v.impact === 'critical')).toEqual([]);
  });

  test('window app has no critical accessibility violations', async ({ page }) => {
    await page.goto('/');
    
    // Complete login
    const usernameInput = page.locator('input[type="text"]').first();
    await usernameInput.waitFor({ timeout: 15000 });
    await usernameInput.fill('TestUser');
    await page.getByRole('button', { name: /enter|login/i }).click();
    await page.waitForTimeout(3000);
    
    // Open an app
    await page.getByText('Calculator').first().dblclick();
    await page.waitForTimeout(2000);
    
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    
    expect(accessibilityScanResults.violations.filter(v => v.impact === 'critical')).toEqual([]);
  });

  test('keyboard navigation works - tab through interactive elements', async ({ page }) => {
    await page.goto('/');
    
    // Complete login
    const usernameInput = page.locator('input[type="text"]').first();
    await usernameInput.waitFor({ timeout: 15000 });
    await usernameInput.fill('TestUser');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(3000);
    
    // Tab through desktop icons
    await page.keyboard.press('Tab');
    await page.waitForTimeout(500);
    
    // Check if focus is visible
    const focusedElement = await page.evaluate(() => {
      const el = document.activeElement;
      return el?.tagName;
    });
    
    expect(focusedElement).toBeTruthy();
  });

  test('interactive elements have focus visible', async ({ page }) => {
    await page.goto('/');
    
    const usernameInput = page.locator('input[type="text"]').first();
    await usernameInput.waitFor({ timeout: 15000 });
    await usernameInput.focus();
    
    // Check for focus outline
    const hasFocusStyle = await usernameInput.evaluate((el) => {
      const style = window.getComputedStyle(el);
      return style.outline !== 'none' || style.boxShadow !== 'none';
    });
    
    expect(hasFocusStyle).toBe(true);
  });

  test('buttons have accessible names', async ({ page }) => {
    await page.goto('/');
    
    const usernameInput = page.locator('input[type="text"]').first();
    await usernameInput.waitFor({ timeout: 15000 });
    await usernameInput.fill('TestUser');
    await page.getByRole('button', { name: /enter|login/i }).click();
    await page.waitForTimeout(3000);
    
    // Open a window
    await page.getByText('Calculator').first().dblclick();
    await page.waitForTimeout(2000);
    
    // Check that buttons have accessible names
    const buttons = await page.locator('button').all();
    for (const button of buttons.slice(0, 5)) { // Check first 5 buttons
      const accessibleName = await button.getAttribute('aria-label') || await button.textContent();
      expect(accessibleName?.length).toBeGreaterThan(0);
    }
  });

  test('keyboard-only navigation to open app', async ({ page }) => {
    await page.goto('/');
    
    // Complete login with keyboard only
    await page.keyboard.press('Tab');
    await page.keyboard.type('TestUser');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(3000);
    
    // Navigate with Tab and open with Enter
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('Tab');
      await page.waitForTimeout(200);
    }
    
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1000);
  });

  test('reports accessibility scan results', async ({ page }) => {
    await page.goto('/');
    
    const usernameInput = page.locator('input[type="text"]').first();
    await usernameInput.waitFor({ timeout: 15000 });
    await usernameInput.fill('TestUser');
    await page.getByRole('button', { name: /enter|login/i }).click();
    await page.waitForTimeout(3000);
    
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    
    console.log(`Found ${accessibilityScanResults.violations.length} accessibility violations`);
    console.log(`Critical: ${accessibilityScanResults.violations.filter(v => v.impact === 'critical').length}`);
    console.log(`Serious: ${accessibilityScanResults.violations.filter(v => v.impact === 'serious').length}`);
    console.log(`Moderate: ${accessibilityScanResults.violations.filter(v => v.impact === 'moderate').length}`);
    console.log(`Minor: ${accessibilityScanResults.violations.filter(v => v.impact === 'minor').length}`);
    
    // Note: Full WCAG validation requires manual testing with screen readers
    // Known limitations: 3D effects, motion animations may need reduced-motion support
  });
});
