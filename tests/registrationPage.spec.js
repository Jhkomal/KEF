import RegisterPage from "../pages/registerPage";
import { test, expect } from "@playwright/test";

test.describe("Registration Page Tests", () => {
  let registerPage;

  test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);
    await registerPage.goto();
    await expect(registerPage.signupButton).toBeVisible();
  });

  test("should navigate to the sign-up page when clicking the sign-up button", async () => {
    await registerPage.clickSignup();
    await registerPage.page.waitForNavigation({ url: /.*\/register/ });
    const currentURL = await registerPage.page.url();
    expect(currentURL).toContain("/register"); 
  });
});
