import type { JSX } from "react";

import "./styles.css";

function GridRow(): JSX.Element {
	return (
		<div className="grid-row-example">
			<div className="news">
				<article className="featured">
					<h3>Featured story</h3>
					<p>The main story of the day. It is as tall as the 3 stories beside it.</p>
				</article>
				<article>
					<h3>Story 1</h3>
					<p>A short summary of the story.</p>
				</article>
				<article>
					<h3>Story 2</h3>
					<p>A short summary of the story.</p>
				</article>
				<article>
					<h3>Story 3</h3>
					<p>A short summary of the story.</p>
				</article>
			</div>
		</div>
	);
}

export default GridRow;
