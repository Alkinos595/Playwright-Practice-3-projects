/**
Get the base URL from environment variables
This function retrieves the base URL from the environment variables based on the provided index (n).
It expects the environment variables to be named as BASE_URL_1, BASE_URL_2, etc. 
If the base URL is not defined, it throws an error.
**/

export function getBaseUrl(n: 1 | 2 | 3): string {
	const key = `BASE_URL_${n}`;
	const baseUrl = process.env[key];
	if (!baseUrl) {
		throw new Error(`Base URL not defined for ${key}. Please set it in your environment variables.`);
	}
	return baseUrl;
}
