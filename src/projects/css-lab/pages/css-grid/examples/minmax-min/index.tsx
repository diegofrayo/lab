import type { JSX } from "react";

import "./styles.css";

function MinmaxMin(): JSX.Element {
	return (
		<div className="minmax-min">
			<section>
				<h3>repeat(auto-fit, min(300px, 100%))</h3>
				<p>
					Columns are 300px and never grow, so there can be free space on the right. Below 300px, they
					shrink with the container.
				</p>
				<div className="grid-fixed-min">
					<div>1</div>
					<div>2</div>
					<div>3</div>
				</div>
			</section>

			<section>
				<h3>repeat(auto-fit, minmax(300px, 1fr))</h3>
				<p>
					Columns are at least 300px and grow to fill the row. Below 300px, they overflow the container.
				</p>
				<div className="grid-fit-minmax">
					<div>1</div>
					<div>2</div>
					<div>3</div>
				</div>
			</section>

			<section>
				<h3>repeat(auto-fill, minmax(300px, 1fr))</h3>
				<p>
					Same as the previous one, but the empty columns keep their space. It also overflows below
					300px.
				</p>
				<div className="grid-fill-minmax">
					<div>1</div>
					<div>2</div>
					<div>3</div>
				</div>
			</section>

			<section>
				<h3>repeat(auto-fit, minmax(min(100%, 300px), 1fr))</h3>
				<p>
					Columns grow to fill the row, and min() lets them shrink below 300px, so they never overflow.
				</p>
				<div className="grid-fit-minmax-min-300">
					<div>1</div>
					<div>2</div>
					<div>3</div>
				</div>
			</section>

			<section>
				<h3>repeat(auto-fit, minmax(min(100%, 472px), 1fr))</h3>
				<p>Same as the previous one with a bigger minimum, so the items wrap into one column earlier.</p>
				<div className="grid-fit-minmax-min-472">
					<div>1</div>
					<div>2</div>
					<div>3</div>
				</div>
			</section>
		</div>
	);
}

export default MinmaxMin;
