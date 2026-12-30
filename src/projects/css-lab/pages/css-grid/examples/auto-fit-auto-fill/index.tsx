import type { JSX } from "react";

import "./styles.css";

function AutoFitAutoFill(): JSX.Element {
	return (
		<div className="auto-fit-auto-fill">
			<h3>auto-fill</h3>
			<div className="grid-auto-fill">
				<div>1</div>
				<div>2</div>
				<div>3</div>
			</div>

			<h3>auto-fit</h3>
			<div className="grid-auto-fit">
				<div>1</div>
				<div>2</div>
				<div>3</div>
			</div>
		</div>
	);
}

export default AutoFitAutoFill;
