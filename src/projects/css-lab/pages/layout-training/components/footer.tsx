import type { JSX } from "react";
import cn from "cnfast";

function Footer({ className }: { className?: string }): JSX.Element {
	const classes = {
		container: cn(
			"sticky bottom-0 z-20 col-span-full hidden h-10 items-center justify-center bg-black px-4 text-sm text-white sm:flex",
			className,
		),
	};

	return (
		<footer className={classes.container}>
			<p className="truncate">Layout Training · Clon de YouTube hecho con CSS Grid</p>
		</footer>
	);
}

export default Footer;
