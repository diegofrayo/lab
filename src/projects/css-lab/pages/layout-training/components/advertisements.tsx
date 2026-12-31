import type { JSX } from "react";
import cn from "cnfast";

function Advertisements({ className }: { className?: string }): JSX.Element {
	const classes = {
		container: cn(
			"sticky top-14 hidden h-[calc(100vh-96px)] overflow-y-auto px-3 py-2 xl:block",
			className,
		),
	};

	return (
		<aside
			aria-label="Publicidad"
			className={classes.container}
		>
			<ul className="grid gap-4">
				{ADVERTISEMENTS.map((advertisement) => (
					<li key={advertisement.title}>
						<AdvertisementCard advertisement={advertisement} />
					</li>
				))}
			</ul>
		</aside>
	);
}

export default Advertisements;

// --- COMPONENTS ---

function AdvertisementCard({ advertisement }: { advertisement: Advertisement }): JSX.Element {
	const classes = {
		container: cn("grid min-h-44 content-between gap-3 rounded-xl p-4", advertisement.color),
	};

	return (
		<article className={classes.container}>
			<span className="text-xs font-medium">Anuncio</span>
			<div>
				<h2 className="text-lg leading-tight font-bold">{advertisement.title}</h2>
				<p className="mt-1 text-sm">{advertisement.description}</p>
			</div>
		</article>
	);
}

// --- CONSTANTS ---

const ADVERTISEMENTS: Advertisement[] = [
	{
		title: "Café de montaña",
		description: "Recibe granos recién tostados en casa. 20 % en tu primer pedido.",
		color: "bg-amber-300 text-amber-950",
	},
	{
		title: "Viaja a Cartagena",
		description: "Vuelo y hotel desde $499.000. Reserva antes del domingo.",
		color: "bg-sky-700 text-white",
	},
	{
		title: "Aprende CSS Grid",
		description: "Curso práctico de 4 semanas. La primera clase es gratis.",
		color: "bg-fuchsia-700 text-white",
	},
];

// --- TYPES ---

type Advertisement = Record<"title" | "description" | "color", string>;
