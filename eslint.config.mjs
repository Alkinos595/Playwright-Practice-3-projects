import tseslint from '@typescript-eslint/eslint-plugin';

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
];
