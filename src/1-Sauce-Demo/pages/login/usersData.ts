export type Credentials = {
	username: string;
	password: string;
};

/* Public test data: the login page itself shows these users and their shared password */
const COMMON_PASSWORD = 'secret_sauce';

export const wrongCredentials: Credentials = {
	username: 'wrong_user',
	password: 'wrong_password',
};

export const validUser: Credentials = {
	username: 'standard_user',
	password: COMMON_PASSWORD,
};

export const lockedOutUser: Credentials = {
	username: 'locked_out_user',
	password: COMMON_PASSWORD,
};

export const problemUser: Credentials = {
	username: 'problem_user',
	password: COMMON_PASSWORD,
};

export const performanceGlitchUser: Credentials = {
	username: 'performance_glitch_user',
	password: COMMON_PASSWORD,
};

export const errorUser: Credentials = {
	username: 'error_user',
	password: COMMON_PASSWORD,
};

export const visualUser: Credentials = {
	username: 'visual_user',
	password: COMMON_PASSWORD,
};
