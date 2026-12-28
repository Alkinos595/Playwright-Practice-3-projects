export type LoginProps = {
	usernameInputLocator: string;
	passwordInputLocator: string;
	loginButtonLocator: string;
	inventoryContainerTestId: string;
};

export const loginProps: LoginProps = {
	usernameInputLocator: '#user-name',
	passwordInputLocator: '#password',
	loginButtonLocator: '#login-button',
	inventoryContainerTestId: 'inventory-container',
};
