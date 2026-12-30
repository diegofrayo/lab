import { readFile } from "node:fs/promises";
import path from "node:path";
import { codeToHtml } from "shiki";

import type { ExampleCode, ExampleCodeById, GridTopic } from "./css-grid.types";

const EXAMPLES_PATH = path.join(process.cwd(), "src/projects/css-lab/pages/css-grid/examples");

// The code shown on the page is the source of the example files, so it always matches the result.
export async function loadExamplesCode(topics: GridTopic[]): Promise<ExampleCodeById> {
	const ids = topics.flatMap((topic) => topic.examples.map((example) => example.id));
	const entries = await Promise.all(ids.map(async (id) => [id, await loadExampleCode(id)] as const));

	return Object.fromEntries(entries);
}

async function loadExampleCode(id: string): Promise<ExampleCode> {
	const [tsx, css] = await Promise.all([
		readFile(path.join(EXAMPLES_PATH, id, "index.tsx"), "utf8"),
		readFile(path.join(EXAMPLES_PATH, id, "styles.css"), "utf8"),
	]);

	const [tsxHtml, cssHtml] = await Promise.all([highlightCode(tsx, "tsx"), highlightCode(css, "css")]);

	return { tsxHtml, cssHtml };
}

function highlightCode(code: string, lang: "css" | "tsx"): Promise<string> {
	// "inline" returns only the colored tokens, because CodeBlock already renders the <pre> and <code> tags
	return codeToHtml(code.trim(), { lang, theme: "github-dark-default", structure: "inline" });
}
