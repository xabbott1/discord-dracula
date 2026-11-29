import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {test} from "node:test";
import vm from "node:vm";

// benchmark.js is a plain script that gets eval'd inside Discord, so load it
// into a bare context and call its functions the same way the browser would.
const context = vm.createContext({});
vm.runInContext(readFileSync(new URL("./benchmark.js", import.meta.url), "utf8"), context);

const { $extractSelectors } = context;

// Spread into a local array: values from a vm context have a different Array prototype.
const extract = (css) => [...$extractSelectors(css)];

test("splits a comma separated rule", () => {
	assert.deepEqual(
		extract("a, b { color: red; }\n.c, d { color: blue; }"),
		["a", "b", ".c", "d"],
	);
});

test("keeps commas inside :is()/:not() in one selector", () => {
	assert.deepEqual(
		extract(":is(a, :not(b, c)) { color: red; }"),
		[":is(a, :not(b, c))"],
	);
});

test("drops at-rules with blocks", () => {
	assert.deepEqual(
		extract("@media screen { .a { color: red; } } .b { color: blue; }"),
		[".b"],
	);
});

test("trims ::before/::after", () => {
	assert.deepEqual(extract("a::before { content: ''; }"), ["a"]);
});
