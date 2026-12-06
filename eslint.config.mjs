import sapphireEslintConfig from '@sapphire/eslint-config';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig(globalIgnores(['**/node_modules/**', '**/dist/**', '**/*.d.ts', '**/coverage/**']), ...sapphireEslintConfig, {
	languageOptions: {
		parserOptions: {
			tsconfigRootDir: import.meta.dirname,
			project: './tsconfig.eslint.json'
		}
	}
});
