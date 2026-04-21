import { test, expect } from "@playwright/test"
import { LoginPageWrapper } from "../UI/Wrapppers/LoginPage";
import { baseURL } from "../UI/Utils/UrlEndpoints";
import { errorCredentialsMessage } from "../UI/Utils/CommonConstants";

test.describe("CRUD test cases for booking",  async () => {
    const wrongEmail = "atest@emailfake.com";
    const wrongPassword = "wrongPassword";

    test("Test Case 1 Validate that logging in with incorrect credentials returns message: Incorrect email or password",
        { tag: ["@Bug1"]}, async ({ page }) => {
        await page.goto(baseURL);
        const loginPage: LoginPageWrapper = new LoginPageWrapper(page);
        await loginPage.login(wrongEmail, wrongPassword);

        // It fails because of the bug that requests you to do a captcha instead of throwing the error.
        await expect(loginPage.ErrorsListMessage).toHaveText(errorCredentialsMessage);
    });
});