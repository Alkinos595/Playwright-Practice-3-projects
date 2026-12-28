import { type Page } from '@playwright/test';
import { type Credentials } from './usersData';
import { LoginPage } from './loginPage';

export class LoginSteps {
	readonly loginPage: LoginPage;

	constructor(page: Page) {
		this.loginPage = new LoginPage(page);
	}

	async login(user: Credentials) {
		await this.loginPage.goto();
		await this.loginPage.fillUsername(user.username);
		await this.loginPage.fillPassword(user.password);
		await this.loginPage.clickLogin();
	}
}
