import { defineConfig, type UserConfig } from 'tsdown';
import Replace from 'unplugin-replace/rolldown';

const baseOptions: UserConfig = {
	entry: ['src/index.ts', 'src/register.ts'],
	dts: true,
	minify: false,
	deps: { neverBundle: true },
	sourcemap: true,
	target: 'es2024',
	tsconfig: 'src/tsconfig.json',
	outDir: 'dist',
	format: 'esm'
};

export function createTsdownConfig(options: UserConfig = {}) {
	return defineConfig({ ...baseOptions, ...options });
}

export function versionInjectorPlugin(version: string) {
	return Replace({
		values: [
			{
				find: /\[VI]{{inject}}\[\/VI]/,
				replacement: version
			}
		]
	});
}
