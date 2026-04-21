import { Locator, Page } from "@playwright/test";

export class LoginPageWrapper {
    constructor(protected page: Page){
    }

    get LoginLinkInUpperContainer(): Locator {
        return this.page.locator(".container.upper #customer_login_link");
    }

    get EmailAddressInput(): Locator {
        return this.page.locator("#customer_email");
    }

    get PasswordInput(): Locator {
        return this.page.locator("#customer_password");
    }

    get SignInButton(): Locator {
        return this.page.locator(`input[value="Sign In"]`);
    }

    get ErrorsListMessage(): Locator {
        return this.page.locator(".errors li");
    }

    /**
     *
     * @param userEmail
     * @param password
     */
    async login(userEmail: string, password: string): Promise<void> {
        await this.LoginLinkInUpperContainer.click();
        await this.EmailAddressInput.fill(userEmail);
        await this.PasswordInput.fill(password);
        await this.SignInButton.click();
    }
}