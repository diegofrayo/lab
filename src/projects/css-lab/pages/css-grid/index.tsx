import type { JSX } from "react";

import ExamplesExplorer from "./components/examples-explorer";
import { TOPICS } from "./css-grid.data";
import { loadExamplesCode } from "./css-grid.loader.server";

async function CssGrid(): Promise<JSX.Element> {
	const codeById = await loadExamplesCode(TOPICS);

	return (
		<ExamplesExplorer
			topics={TOPICS}
			codeById={codeById}
		/>
	);
}

export default CssGrid;
