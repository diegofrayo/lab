import type { JSX } from "react";

import cn from "~/lib/cn";

const PAGES = [
	{ href: "/css-lab/css-grid", name: "CSS Grid" },
	{ href: "/css-lab/dashboard-shell", name: "Dashboard Shell" },
	{ href: "/css-lab/hero", name: "Hero" },
	{ href: "/css-lab/layout-training", name: "Layout Training" },
	{ href: "/css-lab/layout-training/final", name: "Layout Training (Final)" },
	{ href: "/css-lab/playground", name: "Playground" },
	{ href: "/css-lab/pricing-grid", name: "Pricing Grid" },
];

function CssLabPage(): JSX.Element {
	return (
		<main className="mx-auto max-w-2xl px-6 py-12">
			<header className="mb-8">
				<h1 className="text-3xl font-bold">CSS Lab</h1>
				<p className="mt-2 text-gray-600">Pages to practice layouts with plain CSS.</p>
			</header>

			<nav>
				<ul className="flex flex-col gap-4">
					{PAGES.map((page) => (
						<li key={page.href}>
							<a
								href={page.href}
								className={cssLabPageStyles.card}
							>
								<h2 className="font-mono text-lg font-semibold">{page.name}</h2>
							</a>
						</li>
					))}
				</ul>
			</nav>
		</main>
	);
}

// --- STYLES ---

const cssLabPageStyles = {
	card: cn(
		"block border-2 border-black bg-white p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-0 active:translate-y-0 active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
	),
};

export default CssLabPage;
