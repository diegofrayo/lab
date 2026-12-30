import type { JSX } from "react";

import "./styles.css";

function GridColumn(): JSX.Element {
	return (
		<div className="grid-column-example">
			<form className="form">
				<label className="half">
					First name
					<input type="text" />
				</label>
				<label className="half">
					Last name
					<input type="text" />
				</label>
				<label className="full">
					Address
					<input type="text" />
				</label>
				<label className="third">
					City
					<input type="text" />
				</label>
				<label className="third">
					State
					<input type="text" />
				</label>
				<label className="third">
					ZIP code
					<input type="text" />
				</label>
				<button
					type="button"
					className="submit"
				>
					Save address
				</button>
			</form>
		</div>
	);
}

export default GridColumn;
