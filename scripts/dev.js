import {copyFileSync, existsSync, mkdirSync, writeFileSync} from "node:fs";
import {join} from "node:path";
import {watch} from "chokidar";
import chalk from "chalk";
import dotenv from "dotenv";

import {compile, dateHeader, themeHeader} from "./utils.js";

const dotenvResult = dotenv.config();
const themesDir = dotenvResult.parsed?.THEMES_DIR;

const srcDir = join(import.meta.dirname, "../src");
const distPath = join(import.meta.dirname, "../dist");
const outCssPath = join(distPath, "main.css");

if (dotenvResult.error || !themesDir) {
	const envPath = join(import.meta.dirname, "../.env");
	const envExamplePath = join(import.meta.dirname, "../.env.example");

	console.log(chalk.red("In order to test this theme, set the "
		+ chalk.underline("THEMES_DIR") + " variable in .env to your client mod's "
		+ chalk.underline("themes") + " directory!"));
	console.log();

	if (!existsSync(envPath)) {
		copyFileSync(envExamplePath, envPath);
	}

	process.exit(1);
}

if (!existsSync(themesDir)) {
	console.log(chalk.red("Specified theme directory "
		+ chalk.underline("THEMES_DIR") + " in .env does not exist! "
		+ chalk.white("(")
		+ chalk.gray(chalk.dim(themesDir))
		+ chalk.white(")")));
	console.log();

	process.exit(1);
}

function compileTheme() {
	const remoteCssPath = join(themesDir, "dracula.theme.css");

	try {
		const output = themeHeader + compile({style: "expanded", sourceMap: false}).css;

		mkdirSync(distPath, {recursive: true});
		writeFileSync(outCssPath, output);
		writeFileSync(remoteCssPath, output);
		process.exitCode = 0;
		return true;
	} catch (e) {
		console.log(dateHeader() + chalk.red(" Failed to compile theme"));
		console.log(e.sassMessage ? e.message : e);
		process.exitCode = 1;
		return false;
	}
}

console.log(chalk.dim("Writing to theme directory " + chalk.gray(chalk.dim(themesDir))));
console.log();

if (process.argv.includes("--watch")) {
	console.log(dateHeader() + chalk.green(" Watching for changes..."));

	watch(srcDir).on("change", () => {
		if (compileTheme()) {
			console.log(dateHeader() + chalk.green(" Successfully recompiled theme."));
		}
	});
}

if (compileTheme()) {
	console.log(dateHeader() + chalk.green(" Successfully compiled theme."));
}
