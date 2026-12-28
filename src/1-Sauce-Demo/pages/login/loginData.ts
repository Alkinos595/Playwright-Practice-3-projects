export type LoginProps = {
	usernameLocator: string;
	passwordLocator: string;
	loginButtonLocator: string;
	inventoryTestId: string;
};

export const loginProps: LoginProps = {
	usernameLocator: '#user-name',
	passwordLocator: '#password',
	loginButtonLocator: '#login-button',
	inventoryTestId: 'inventory-container',
};
