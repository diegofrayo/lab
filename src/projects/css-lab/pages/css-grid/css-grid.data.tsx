import type { GridTopic } from "./css-grid.types";
import AutoFitAutoFill from "./examples/auto-fit-auto-fill";
import GridTemplateAreas from "./examples/grid-template-areas";
import MinmaxMin from "./examples/minmax-min";

// To add an example: create "examples/<id>/index.tsx" and "examples/<id>/styles.css", then list it here.
export const TOPICS: GridTopic[] = [
	{
		name: "auto-fit & auto-fill",
		examples: [
			{
				id: "auto-fit-auto-fill",
				title: "auto-fit vs auto-fill",
				description:
					"Both create as many columns as fit in the container. When there is space for more columns than items, auto-fill keeps the empty columns, while auto-fit collapses them so the items take all the space. When the items fill the first row, both look the same.",
				preview: <AutoFitAutoFill />,
			},
		],
	},
	{
		name: "minmax & min",
		examples: [
			{
				id: "minmax-min",
				title: "minmax() and min()",
				description:
					"minmax() sets the minimum and maximum size of a column. min() picks the smallest of its values, so min(100%, 300px) prevents a column from being wider than the container. Resize the result below 300px to see which grids overflow.",
				preview: <MinmaxMin />,
			},
		],
	},
	{
		name: "grid-template-areas",
		examples: [
			{
				id: "grid-template-areas",
				title: "Responsive page layout",
				description:
					"grid-template-areas draws the layout with names, and each item takes its place with grid-area. To make it responsive, only the columns and the areas change: 1 column by default, 2 columns from 500px and 3 columns from 800px. It uses container queries, so it responds to the result box; in a real page you could use media queries instead.",
				preview: <GridTemplateAreas />,
			},
		],
	},
];
