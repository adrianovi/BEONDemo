import { test, expect } from "@playwright/test"
import { LoginPageWrapper } from "../UI/Wrapppers/LoginPage";
import { baseURL } from "../UI/Utils/UrlEndpoints";

test.describe("CRUD test cases for booking",  async () => {

    test("Test Case 11111 log in", async ({ page }) => {
        await page.goto(baseURL);
        const loginPage: LoginPageWrapper = new LoginPageWrapper(page);
        await loginPage.LoginLinkInUpperContainer.click();
    });
});