import { test, expect } from "@playwright/test";
import RegisterPage from "../pages/registerPage";

test.describe("Registration Page Tests", () => {
  let registerPage;

  test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);
    await page.goto("https://kef.com.np");
    await expect(registerPage.signupButton).toBeVisible();
  });

  test("Navigate to the Sign Up page", async () => {
    await registerPage.navigateToSignUp();
    await registerPage.page.waitForNavigation({ url: /.*\/register/ });
    const currentURL = await registerPage.page.url();
    expect(currentURL).toContain("/register");
  });

  test("Register a new user successfully", async () => {
    await registerPage.navigateToSignUp();
    await registerPage.completeRegistration(
      null,
      null,
      "Password@123",
      "Password@123",
      "9876543210",
      "koshi",
      "morang",
      "Gramthan"
    );
  });
});
   