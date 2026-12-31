import type { JSX } from "react";

import "./styles.css";

function GridAutoFlow(): JSX.Element {
	return (
		<div className="grid-auto-flow">
			<section>
				<h3>grid-auto-flow: row</h3>
				<p>The default: without defined columns, each item goes in a new row.</p>
				<div className="grid-flow-row">
					<div>1</div>
					<div>A longer item</div>
					<div>3</div>
				</div>
			</section>

			<section>
				<h3>grid-auto-flow: column</h3>
				<p>
					Each item goes in a new column instead. The new columns are auto, so their width depends on
					their content.
				</p>
				<div className="grid-flow-column">
					<div>1</div>
					<div>A longer item</div>
					<div>3</div>
				</div>
			</section>

			<section>
				<h3>column, with grid-auto-columns: minmax(0, 1fr)</h3>
				<p>
					grid-auto-columns sets the size of those new columns. Here they are all equal, and you
					don&apos;t need to know how many items there are.
				</p>
				<div className="grid-flow-column-equal">
					<div>1</div>
					<div>A longer item</div>
					<div>3</div>
				</div>
			</section>

			<section>
				<h3>column, with grid-auto-columns: max-content</h3>
				<p>
					Each column is exactly as wide as its content. Unlike auto columns, they don&apos;t stretch to
					fill the row, and their text never wraps when space is tight. It is useful for a list of tags
					or tabs, with overflow-x: auto to scroll when they don&apos;t fit.
				</p>
				<div className="grid-flow-column-max-content">
					<div>1</div>
					<div>A longer item</div>
					<div>3</div>
				</div>
			</section>

			<section>
				<h3>column, with grid-auto-columns: 160px</h3>
				<p>
					A horizontal list: every item is 160px wide, and overflow-x: auto makes the list scroll when
					they don&apos;t fit.
				</p>
				<div className="grid-flow-column-scroll">
					<div>1</div>
					<div>2</div>
					<div>3</div>
					<div>4</div>
					<div>5</div>
					<div>6</div>
					<div>7</div>
					<div>8</div>
				</div>
			</section>

			<section>
				<h3>row, with items that take 2 columns</h3>
				<p>
					Item 2 doesn&apos;t fit beside item 1, so it moves to the next row and leaves an empty cell.
					The grid never goes back to fill it.
				</p>
				<div className="grid-flow-row-gaps">
					<div className="wide">1</div>
					<div className="wide">2</div>
					<div>3</div>
					<div>4</div>
				</div>
			</section>

			<section>
				<h3>grid-auto-flow: row dense</h3>
				<p>
					dense goes back and fills the empty cells with later items. Only the visual order changes: the
					keyboard and screen readers still follow the HTML order, so avoid it when the order matters.
				</p>
				<div className="grid-flow-row-dense">
					<div className="wide">1</div>
					<div className="wide">2</div>
					<div>3</div>
					<div>4</div>
				</div>
			</section>
		</div>
	);
}

export default GridAutoFlow;
