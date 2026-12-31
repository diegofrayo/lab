import type { JSX } from "react";

import "./styles.css";

function PlaceItems(): JSX.Element {
	return (
		<div className="place-items">
			<section>
				<h3>Without place-items</h3>
				<p>By default, each item stretches to fill its cell.</p>
				<div className="grid-stretch">
					<div>1</div>
					<div>2</div>
					<div>3</div>
				</div>
			</section>

			<section>
				<h3>place-items: center</h3>
				<p>
					Each item is centered in its cell, in both directions. It no longer stretches, so it is as big
					as its content. The gray lines separate the cells.
				</p>
				<div className="grid-center">
					<div>1</div>
					<div>2</div>
					<div>3</div>
				</div>
			</section>

			<section>
				<h3>place-items: end start</h3>
				<p>
					With two values, the first one is align-items (vertical) and the second one is justify-items
					(horizontal). Here the items go to the bottom left of their cells.
				</p>
				<div className="grid-end-start">
					<div>1</div>
					<div>2</div>
					<div>3</div>
				</div>
			</section>

			<section>
				<h3>place-self: end, in one item</h3>
				<p>place-self does the same for a single item, and overrides the place-items of the grid.</p>
				<div className="grid-center">
					<div>1</div>
					<div className="self-end">2</div>
					<div>3</div>
				</div>
			</section>

			<section>
				<h3>place-items: center, with one item</h3>
				<p>
					The most common use: center something in a box. The grid has a single cell that fills the box,
					so 2 lines of CSS are enough.
				</p>
				<div className="grid-single-center">
					<div>Centered</div>
				</div>
			</section>

			<section>
				<h3>place-content: center</h3>
				<p>
					Don&apos;t confuse them: place-items moves each item inside its cell, while place-content moves
					all the cells together inside the grid. It needs free space, so here the columns are 60px wide
					instead of 1fr.
				</p>
				<div className="grid-content-center">
					<div>1</div>
					<div>2</div>
					<div>3</div>
				</div>
			</section>
		</div>
	);
}

export default PlaceItems;
