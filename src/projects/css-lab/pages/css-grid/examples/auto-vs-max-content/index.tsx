import type { JSX } from "react";

import "./styles.css";

function AutoVsMaxContent(): JSX.Element {
	return (
		<div className="auto-vs-max-content">
			<section>
				<h3>auto 1fr 24px</h3>
				<p>
					An auto column can be anywhere between its min-content and max-content width. 1fr means
					minmax(auto, 1fr), so the long word stops the middle column from shrinking. When space is
					tight, the first column shrinks instead and its text wraps.
				</p>
				<div className="grid-auto">
					<div>First column</div>
					<div>a_very_long_word_that_cannot_wrap</div>
					<div>⋮</div>
				</div>
			</section>

			<section>
				<h3>max-content 1fr 24px</h3>
				<p>
					A max-content column is always as wide as its content needs, so it never shrinks. But the
					middle column still can&apos;t get narrower than the long word, so the grid overflows.
				</p>
				<div className="grid-max-content">
					<div>First column</div>
					<div>a_very_long_word_that_cannot_wrap</div>
					<div>⋮</div>
				</div>
			</section>

			<section>
				<h3>max-content minmax(0, 1fr) 24px</h3>
				<p>
					The solution: the first column keeps its width, and minmax(0, 1fr) lets the middle column
					absorb the shrinking. overflow-wrap breaks the long word so it doesn&apos;t spill out of its
					column.
				</p>
				<div className="grid-max-content-minmax">
					<div>First column</div>
					<div>a_very_long_word_that_cannot_wrap</div>
					<div>⋮</div>
				</div>
			</section>

			<section>
				<h3>auto 1fr 24px, with a fixed-width item</h3>
				<p>
					The first item has its own width (36px), so its min-content and max-content are the same and
					the auto column can&apos;t shrink. flex-shrink: 0 is not needed: it only affects flex items.
				</p>
				<div className="grid-auto">
					<div className="avatar">A</div>
					<div>a_very_long_word_that_cannot_wrap</div>
					<div>⋮</div>
				</div>
			</section>

			<section>
				<h3>0 1fr 24px, with a fixed-width item</h3>
				<p>
					A common mistake: 0 is not auto. The column is 0px wide, so the 36px item overflows it and
					overlaps the middle column.
				</p>
				<div className="grid-zero">
					<div className="avatar">A</div>
					<div>a_very_long_word_that_cannot_wrap</div>
					<div>⋮</div>
				</div>
			</section>
		</div>
	);
}

export default AutoVsMaxContent;
