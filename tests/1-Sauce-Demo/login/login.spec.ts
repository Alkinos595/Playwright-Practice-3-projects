import { expect, test } from '@playwright/test';
import { LoginSteps } from '@/1-Sauce-Demo/pages/login/loginSteps';
import { validUser } from '@/1-Sauce-Demo/pages/login/usersData';
import { getBaseUrl } from '@/utils/configManager';

test.use({ baseURL: getBaseUrl(1) });

test('a valid user can log in', async ({ page }) => {
	const loginSteps = new LoginSteps(page);

	await loginSteps.login(validUser);

	await expect(loginSteps.loginPage.inventoryContainer).toBeVisible();
});
