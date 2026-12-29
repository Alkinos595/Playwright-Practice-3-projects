export type LoginProps = {
	usernameInputLocator: string;
	passwordInputLocator: string;
	loginButtonLocator: string;
	inventoryContainerTestId: string;
	errorMessageTestId: string;
	errorMessageWrongCredentialsText: string;
	errorMessageLockedOutUserText: string;
};

export const loginProps: LoginProps = {
	usernameInputLocator: '#user-name',
	passwordInputLocator: '#password',
	loginButtonLocator: '#login-button',
	inventoryContainerTestId: 'inventory-container',
	errorMessageTestId: 'error',
	errorMessageWrongCredentialsText: 'Epic sadface: Username and password do not match any user in this service',
	errorMessageLockedOutUserText: 'Epic sadface: Sorry, this user has been locked out.',
};
