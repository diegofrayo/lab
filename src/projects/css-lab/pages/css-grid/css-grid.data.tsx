import type { GridTopic } from "./css-grid.types";
import AutoFitAutoFill from "./examples/auto-fit-auto-fill";
import AutoVsMaxContent from "./examples/auto-vs-max-content";
import GridAutoFlow from "./examples/grid-auto-flow";
import GridColumn from "./examples/grid-column";
import GridRow from "./examples/grid-row";
import GridTemplateAreas from "./examples/grid-template-areas";
import MinmaxMin from "./examples/minmax-min";
import MinmaxZero from "./examples/minmax-zero";
import PlaceItems from "./examples/place-items";
import Subgrid from "./examples/subgrid";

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
			{
				id: "minmax-zero",
				title: "minmax(0, 1fr) vs 1fr",
				description:
					"Why use 0 as the minimum? 1fr means minmax(auto, 1fr), so a column can't get narrower than its min-content width: its longest word, code line or image. minmax(0, 1fr) removes that limit, so the columns are equal whatever their content is. Then handle the wide content with overflow-x or overflow-wrap. Resize the result to see the difference.",
				preview: <MinmaxZero />,
			},
		],
	},
	{
		name: "auto & max-content",
		examples: [
			{
				id: "auto-vs-max-content",
				title: "auto vs max-content",
				description:
					"How to keep a column as wide as its content without setting a fixed width. An auto column can shrink when space is tight, while a max-content column never does. Combine it with minmax(0, 1fr) so the flexible column absorbs the shrinking. Resize the result below 400px to see the difference.",
				preview: <AutoVsMaxContent />,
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
	{
		name: "subgrid",
		examples: [
			{
				id: "subgrid",
				title: "Aligned pricing cards",
				description:
					"With subgrid, a nested grid uses the rows or columns of its parent instead of creating its own. Here each card uses 5 rows of the parent, so every row is as tall as its tallest content and the prices, features and buttons line up across cards, even when their texts have different lengths.",
				preview: <Subgrid />,
			},
		],
	},
	{
		name: "grid-column & grid-row",
		examples: [
			{
				id: "grid-column",
				title: "grid-column: address form",
				description:
					"grid-column sets how many columns an item takes and where it starts and ends. In a form, it lets each field have its own width while everything stays aligned to the same 6 columns. Below 500px, the fields are stacked in 1 column.",
				preview: <GridColumn />,
			},
			{
				id: "grid-row",
				title: "grid-row: featured story",
				description:
					"grid-row does the same with rows. In a news page, the featured story takes 3 rows, so it is as tall as the 3 stories beside it without setting a height. Below 500px, the stories are stacked in 1 column.",
				preview: <GridRow />,
			},
		],
	},
	{
		name: "grid-auto-flow & grid-auto-columns",
		examples: [
			{
				id: "grid-auto-flow",
				title: "grid-auto-flow and grid-auto-columns",
				description:
					"When items don't have a defined place, the grid places them automatically and creates the rows or columns it needs. grid-auto-flow sets the direction: row adds rows (the default) and column adds columns. grid-auto-columns sets the size of the columns created this way, which grid-template-columns doesn't define. Resize the result to see the horizontal list scroll.",
				preview: <GridAutoFlow />,
			},
		],
	},
	{
		name: "place-items",
		examples: [
			{
				id: "place-items",
				title: "place-items: align items in their cells",
				description:
					"place-items sets the position of every item inside its cell. It is a shorthand for align-items (vertical) and justify-items (horizontal), and one value sets both. It is the shortest way to center something: display: grid and place-items: center.",
				preview: <PlaceItems />,
			},
		],
	},
];
