import type { JSX } from "react";

import cn from "~/lib/cn";

function Playground(): JSX.Element {
	// --- STYLES ---
	const classes = {
		wrapperFlex: cn(
			"flex w-125 max-w-full flex-wrap",
			"*:flex-[1_1_150px] *:border *:border-[rgb(237,148,148)] *:bg-[red]",
		),
		wrapperGrid: cn(
			"grid w-125 max-w-full grid-cols-[repeat(3,1fr)]",
			"*:border *:border-[rgb(237,148,148)] *:bg-[red]",
		),
	};

	return (
		<main className="p-4 sm:p-10">
			<div>
				<h2 className="text-xl">Flex Layout</h2>
				<div className={classes.wrapperFlex}>
					<div>One</div>
					<div>Two</div>
					<div>Three</div>
					<div>Four</div>
					<div>Five</div>
					<div>Six</div>
					<div>Seven</div>
				</div>
			</div>

			<hr className="my-8" />

			<div>
				<h2 className="text-xl">Grid Layout</h2>
				<div className={classes.wrapperGrid}>
					<div>One</div>
					<div>Two</div>
					<div>Three</div>
					<div>Four</div>
					<div>Five</div>
					<div>Six</div>
					<div>Seven</div>
				</div>
			</div>
		</main>
	);
}

export default Playground;
