import { expect, test } from '@playwright/test';
import { LoginSteps } from '@/1-Sauce-Demo/pages/login/loginSteps';
import { validUser, lockedOutUser, wrongCredentials } from '@/1-Sauce-Demo/pages/login/usersData';
import { getBaseUrl } from '@/utils/configManager';
import { loginProps } from '@/1-Sauce-Demo/pages/login/loginData';
test.use({ baseURL: getBaseUrl(1) });

test.describe('Login page', () => {
	test('a valid user can log in', async ({ page }) => {
		const loginSteps = new LoginSteps(page);

		await loginSteps.login(validUser);

		await expect(loginSteps.loginPage.inventoryContainer).toBeVisible();
	});

	test('a locked out user cannot log in', async ({ page }) => {
		const loginSteps = new LoginSteps(page);

		await loginSteps.login(lockedOutUser);

		await expect(loginSteps.loginPage.errorMessage).toHaveText(loginProps.errorMessageLockedOutUserText);
	});

	test('wrong credentials cannot log in', async ({ page }) => {
		const loginSteps = new LoginSteps(page);

		await loginSteps.login(wrongCredentials);

		await expect(loginSteps.loginPage.errorMessage).toHaveText(loginProps.errorMessageWrongCredentialsText);
	});
});
