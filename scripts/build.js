import {mkdirSync, writeFileSync} from "node:fs";
import {join} from "node:path";
import chalk from "chalk";

import {compile, dateHeader, themeHeader} from "./utils.js";

const distPath = join(import.meta.dirname, "../dist");
const outCssPath = join(distPath, "main.css");
const outMapPath = join(distPath, "main.css.map");

try {
	let output = themeHeader;

	const result = compile({style: "compressed", sourceMap: true});

	output += result.css;
	output += "\n/*# sourceMappingURL=main.css.map */";

	mkdirSync(distPath, {recursive: true});
	writeFileSync(outCssPath, output);
	writeFileSync(outMapPath, JSON.stringify(result.sourceMap));

	console.log(dateHeader() + chalk.green(" Successfully compiled theme."));
} catch (e) {
	console.log(dateHeader() + chalk.red(" Failed to compile theme"));
	console.log(e.sassMessage ? e.message : e);
	process.exitCode = 1;
}
