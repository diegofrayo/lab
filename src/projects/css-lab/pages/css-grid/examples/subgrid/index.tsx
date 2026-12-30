import type { JSX } from "react";

import "./styles.css";

function Subgrid(): JSX.Element {
	return (
		<div className="subgrid-example">
			<h3>Without subgrid</h3>
			<div className="cards">
				{PLANS.map((plan) => (
					<Card
						key={plan.name}
						plan={plan}
						className="card"
					/>
				))}
			</div>

			<h3>With subgrid</h3>
			<div className="cards">
				{PLANS.map((plan) => (
					<Card
						key={plan.name}
						plan={plan}
						className="card card-subgrid"
					/>
				))}
			</div>
		</div>
	);
}

export default Subgrid;

// --- COMPONENTS ---

// 5 children = 5 rows
function Card({ plan, className }: { plan: Plan; className: string }): JSX.Element {
	return (
		<article className={className}>
			<h4>{plan.name}</h4>
			<p className="price">${plan.price}</p>
			<p>{plan.description}</p>
			<ul>
				{plan.features.map((feature) => (
					<li key={feature}>{feature}</li>
				))}
			</ul>
			<button type="button">Get started</button>
		</article>
	);
}

// --- CONSTANTS ---

const PLANS = [
	{
		name: "Free",
		price: 0,
		description: "Capture ideas and find them quickly",
		features: ["Sync 2 devices", "1 GB monthly uploads"],
	},
	{
		name: "Personal",
		price: 11.99,
		description:
			"Keep home and family on track, with shared notes, reminders and a calendar for everyone in the house",
		features: ["Sync unlimited devices", "10 GB monthly uploads", "Shared calendar"],
	},
	{
		name: "Organization for large teams and companies",
		price: 49.99,
		description: "Work together in one place",
		features: [
			"Sync unlimited devices",
			"20 GB monthly uploads",
			"Shared calendar",
			"Roles and permissions",
			"Priority support",
		],
	},
];

// --- TYPES ---

type Plan = (typeof PLANS)[number];
