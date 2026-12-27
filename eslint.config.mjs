import tseslint from '@typescript-eslint/eslint-plugin';
import playwright from 'eslint-plugin-playwright';
import prettierRecommended from 'eslint-plugin-prettier/recommended';

export default [
	// 1. Lo que se ignora
	{ ignores: ['playwright-report/', 'test-results/', '*.config.mjs'] },

	// 2. TypeScript con tipos
	...tseslint.configs['flat/recommended-type-checked'],
	{
		languageOptions: {
			parserOptions: { projectService: true },
		},
	},

	// 3. Playwright: sus normas recomendadas
	{
		...playwright.configs['flat/recommended'],
		files: ['tests/**/*.ts', 'src/**/*.ts'],
	},
	// 3b. Mis cambios sobre esas normas
	{
		files: ['tests/**/*.ts', 'src/**/*.ts'],
		rules: {
			'playwright/expect-expect': 'off',
			'playwright/no-wait-for-timeout': 'warn',
		},
	},
	// 4. Calidad: === en vez de ==
	{
		files: ['**/*.ts'],
		rules: { eqeqeq: 'error' },
	},

	// 5. Prettier, siempre el último
	prettierRecommended,
];
