import LoginPage from "../pages/LoginPage";
import { test, expect } from "@playwright/test";

test.describe("Login Page Tests", () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto('auth/login');
  });

  test("should login with valid credentials", async () => {
    await loginPage.SignInForValidCredentials("boroline@yopmail.com", "Password@123");
    await loginPage.page.waitForURL('https://kef.com.np/dashboard');
    const currentURL = await loginPage.page.url();
    expect(currentURL).toContain("/dashboard");
  });
});
