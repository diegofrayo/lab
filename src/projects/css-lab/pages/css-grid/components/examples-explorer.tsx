"use client";

import { useState, type JSX, type MouseEvent } from "react";

import cn from "~/lib/cn";

import type { ExampleCode, ExampleCodeById, GridExample, GridTopic } from "../css-grid.types";
import CodeBlock from "./code-block";
import ResizablePreview from "./resizable-preview";

type ExamplesExplorerProps = {
	codeById: ExampleCodeById;
	topics: GridTopic[];
};

function ExamplesExplorer({ codeById, topics }: ExamplesExplorerProps): JSX.Element {
	// --- STATES & REFS ---
	const [selectedId, setSelectedId] = useState(topics[0]?.examples[0]?.id);

	// --- COMPUTED STATES ---
	const selectedExample = topics
		.flatMap((topic) => topic.examples)
		.find((example) => example.id === selectedId);
	const selectedCode = selectedExample && codeById[selectedExample.id];

	// --- HANDLERS ---
	function handleExampleClick(event: MouseEvent<HTMLButtonElement>): void {
		setSelectedId(event.currentTarget.value);
	}

	return (
		<div className="grid min-h-screen grid-cols-[220px_minmax(0,1fr)]">
			<aside className="border-r-2 border-black p-4">
				<a
					href="/css-lab"
					className="text-sm text-gray-600 hover:underline"
				>
					← CSS Lab
				</a>
				<h1 className="mt-2 mb-6 text-2xl font-bold">CSS Grid</h1>

				<nav
					aria-label="Examples"
					className="flex flex-col gap-6"
				>
					{topics.map((topic) => (
						<section key={topic.name}>
							<h2 className="mb-2 font-mono text-sm font-semibold text-gray-600">{topic.name}</h2>
							<ul className="flex flex-col gap-1">
								{topic.examples.map((example) => (
									<li key={example.id}>
										<button
											type="button"
											value={example.id}
											aria-current={example.id === selectedId}
											className={examplesExplorerStyles.exampleButton}
											onClick={handleExampleClick}
										>
											{example.title}
										</button>
									</li>
								))}
							</ul>
						</section>
					))}
				</nav>
			</aside>

			<main className="p-6">
				{selectedExample && selectedCode && (
					<ExampleDetail
						key={selectedExample.id}
						code={selectedCode}
						example={selectedExample}
					/>
				)}
			</main>
		</div>
	);
}

export default ExamplesExplorer;

// --- COMPONENTS ---

type ExampleDetailProps = {
	code: ExampleCode;
	example: GridExample;
};

function ExampleDetail({ code, example }: ExampleDetailProps): JSX.Element {
	return (
		<article className="flex flex-col gap-6">
			<header>
				<h2 className="text-xl font-bold">{example.title}</h2>
				<p className="mt-1 max-w-3xl text-gray-600">{example.description}</p>
			</header>

			<div className="grid gap-4 lg:grid-cols-2">
				<CodeBlock
					title="TSX"
					codeHtml={code.tsxHtml}
				/>
				<CodeBlock
					title="CSS"
					codeHtml={code.cssHtml}
				/>
			</div>

			<ResizablePreview>{example.preview}</ResizablePreview>
		</article>
	);
}

// --- STYLES ---

const examplesExplorerStyles = {
	exampleButton: cn(
		"w-full cursor-pointer rounded px-2 py-1.5 text-left text-sm hover:bg-gray-100",
		"aria-[current=true]:bg-black aria-[current=true]:text-white",
	),
};
