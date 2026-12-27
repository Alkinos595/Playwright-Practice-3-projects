import tseslint from '@typescript-eslint/eslint-plugin';
import playwright from 'eslint-plugin-playwright';
import prettierRecommended from 'eslint-plugin-prettier/recommended';

export default [
	// 1. Ignored files
	{ ignores: ['playwright-report/', 'test-results/', '*.config.mjs'] },

	// 2. TypeScript, type-aware rules
	...tseslint.configs['flat/recommended-type-checked'],
	{
		languageOptions: {
			parserOptions: { projectService: true },
		},
	},

	// 3. Playwright: recommended rules
	{
		...playwright.configs['flat/recommended'],
		files: ['tests/**/*.ts', 'src/**/*.ts'],
	},
	// 3b. My overrides on top of those rules
	{
		files: ['tests/**/*.ts', 'src/**/*.ts'],
		rules: {
			'playwright/expect-expect': 'off',
			'playwright/no-wait-for-timeout': 'warn',
		},
	},
	// 4. Code quality: === instead of ==
	{
		files: ['**/*.ts'],
		rules: { eqeqeq: 'error' },
	},

	// 5. Prettier, always last
	prettierRecommended,
];
