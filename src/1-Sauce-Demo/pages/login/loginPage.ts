import { type Locator, type Page } from '@playwright/test';
import { loginProps } from './loginData';

export class LoginPage {
	// 1. What the page has
	readonly page: Page;
	readonly usernameInput: Locator;
	readonly passwordInput: Locator;
	readonly loginButton: Locator;
	readonly inventoryContainer: Locator;
	readonly errorMessage: Locator;
	// 2. How to find each piece
	constructor(page: Page) {
		this.page = page;
		this.usernameInput = page.locator(loginProps.usernameInputLocator);
		this.passwordInput = page.locator(loginProps.passwordInputLocator);
		this.loginButton = page.locator(loginProps.loginButtonLocator);
		this.inventoryContainer = page.getByTestId(loginProps.inventoryContainerTestId);
		this.errorMessage = page.getByTestId(loginProps.errorMessageTestId);
	}
	// 3. What you can do, one action each
	async goto() {
		await this.page.goto('/');
	}

	async fillUsername(username: string) {
		await this.usernameInput.fill(username);
	}

	async fillPassword(password: string) {
		await this.passwordInput.fill(password);
	}

	async clickLogin() {
		await this.loginButton.click();
	}
}
