import type { JSX } from "react";

import "./styles.css";

const LONG_CODE = 'const message = "a long line of code that cannot wrap";';

function MinmaxZero(): JSX.Element {
	return (
		<div className="minmax-zero">
			<section>
				<h3>1fr 1fr</h3>
				<p>
					1fr means minmax(auto, 1fr). The auto minimum stops the first column from getting narrower than
					its content, so the columns are not equal and the grid can overflow.
				</p>
				<div className="grid-auto-min">
					<div>
						<pre>{LONG_CODE}</pre>
					</div>
					<div>2</div>
				</div>
			</section>

			<section>
				<h3>minmax(0, 1fr) minmax(0, 1fr)</h3>
				<p>
					With 0 as the minimum, the content no longer affects the column size, so both columns are
					equal. 0 doesn&apos;t make them 0px wide: 1fr still makes them grow. But the code keeps its own
					width, so it spills out of its column.
				</p>
				<div className="grid-zero-min">
					<div>
						<pre>{LONG_CODE}</pre>
					</div>
					<div>2</div>
				</div>
			</section>

			<section>
				<h3>minmax(0, 1fr) minmax(0, 1fr), with overflow-x: auto</h3>
				<p>The solution: the columns are equal, and the code scrolls inside its column.</p>
				<div className="grid-zero-min">
					<div>
						<pre className="scrollable">{LONG_CODE}</pre>
					</div>
					<div>2</div>
				</div>
			</section>

			<section>
				<h3>1fr 1fr, with min-width: 0 in the item</h3>
				<p>
					The same fix from the item&apos;s side: min-width: 0 replaces the item&apos;s automatic
					minimum. It also works for flex items, which have the same problem.
				</p>
				<div className="grid-auto-min">
					<div className="shrinkable">
						<pre className="scrollable">{LONG_CODE}</pre>
					</div>
					<div>2</div>
				</div>
			</section>
		</div>
	);
}

export default MinmaxZero;
