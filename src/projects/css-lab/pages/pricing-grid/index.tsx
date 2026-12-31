import "./styles.css";

import type { JSX } from "react";
import cn from "cnfast";
import { CircleCheckBig } from "lucide-react";

import design from "./design.png";

const LARGE_TEXT_ENABLED = false;

function PricingGrid(): JSX.Element {
	return (
		<main className="box-border p-4 sm:p-10">
			<div className="grid-container">
				{PLANS.map((plan) => {
					return (
						<Column
							key={plan.id}
							plan={plan}
						/>
					);
				})}
			</div>

			<img
				src={design.src}
				alt="Reference design of the pricing grid"
				className="mx-auto"
			/>
		</main>
	);
}

export default PricingGrid;

// --- COMPONENTS ---

function Column({ plan }: { plan: Plan }): JSX.Element {
	const classes = {
		column: cn(
			"column rounded-xl border px-6 sm:px-11",
			plan.isHighlighted
				? "column--highlighted border-[#043873] bg-[#043873] py-11 text-white shadow-[0_4px_50px_rgba(0,0,0,0.08)]"
				: "border-[#FFE492] bg-white py-11 text-[#212529]",
		),
		name: cn("name text-2xl font-semibold"),
		price: cn("price mt-7 text-4xl font-bold", plan.isHighlighted && "tracking-wide text-[#FFE492]"),
		description: cn("description mt-6 text-lg leading-6 font-medium"),
		features: cn("features mt-6 flex flex-col", plan.isHighlighted ? "gap-7" : "gap-6.5"),
		feature: cn(
			"feature flex items-center gap-4",
			plan.isHighlighted ? "text-lg leading-5.5" : "text-base leading-5",
		),
		featureIcon: cn("size-5.5 shrink-0", plan.isHighlighted && "text-[#FFE492]"),
		cta: cn(
			"cta mt-6 h-13 w-fit cursor-pointer rounded-lg border px-10 py-3 font-normal",
			plan.isHighlighted ? "border-[#4F9CF9] bg-[#4F9CF9] text-white" : "border-[#FFE492]",
		),
	};

	return (
		<section className={classes.column}>
			<h2 className={classes.name}>{plan.name}</h2>
			<p className={classes.price}>${plan.price}</p>
			<p className={classes.description}>{plan.description}</p>
			<ul className={classes.features}>
				{plan.features.map((feature) => {
					return (
						<li
							key={feature}
							className={classes.feature}
						>
							<CircleCheckBig
								aria-hidden="true"
								className={classes.featureIcon}
							/>
							<span>{feature}</span>
						</li>
					);
				})}
			</ul>
			<button className={classes.cta}>{plan.ctaLabel}</button>
		</section>
	);
}

// --- CONSTANTS ---

const PLANS = [
	{
		id: "free",
		name: "Free",
		price: 0,
		description: LARGE_TEXT_ENABLED
			? [
					"Capture ideas and find them quickly",
					"Capture ideas and find them quickly",
					"Capture ideas and find them quickly",
					"Capture ideas and find them quickly",
				].join(". ")
			: "Capture ideas and find them quickly",
		features: [
			"Sync unlimited devices",
			"10 GB monthly uploads",
			"200 MB max. note size",
			"Customize Home dashboard and access extra widgets",
			"Connect primary Google Calendar account",
			"Add due dates, reminders, and notifications to your tasks",
		],
		ctaLabel: "Get Started",
		isHighlighted: false,
	},
	{
		id: "personal",
		name: "Personal",
		price: 11.99,
		description: "Keep home and family on track",
		features: [
			"Sync unlimited devices",
			"10 GB monthly uploads",
			"200 MB max. note size",
			"Customize Home dashboard and access extra widgets",
			"Connect primary Google Calendar account",
			"Add due dates, reminders, and notifications to your tasks",
		],
		ctaLabel: "Get Started",
		isHighlighted: true,
	},
	{
		id: "organization",
		name: "Organization",
		price: 49.99,
		description: "Capture ideas and find them quickly",
		features: [
			"Sync unlimited devices",
			"10 GB monthly uploads",
			"200 MB max. note size",
			"Customize Home dashboard and access extra widgets",
			"Connect primary Google Calendar account",
			"Add due dates, reminders, and notifications to your tasks",
		],
		ctaLabel: "Get Started",
		isHighlighted: false,
	},
];

// --- TYPES ---

type Plan = {
	id: string;
	name: string;
	price: number;
	description: string;
	features: string[];
	ctaLabel: string;
	isHighlighted: boolean;
};
