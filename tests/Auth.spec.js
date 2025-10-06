const { test, expect } = require('@playwright/test');


test("Sign up automation test", async ({page}) => {

    const username = "louietoktok123";
    const password = "luwepassword123";
    
    await page.goto("https://www.demoblaze.com/index.html#carouselExampleIndicators");
    await page.locator("#signin2").click();
    await expect(page.locator("#signInModalLabel")).toBeVisible();
    await page.locator("#sign-username").fill(username);
    await page.locator("#sign-password").fill(password);
    await page.locator('button', { hasText: 'Sign up' }).click();

}) 