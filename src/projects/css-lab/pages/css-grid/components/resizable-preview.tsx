"use client";

import { useRef, type JSX, type ReactNode } from "react";
import { useResizeObserver } from "usehooks-ts";

type ResizablePreviewProps = {
	children: ReactNode;
};

function ResizablePreview({ children }: ResizablePreviewProps): JSX.Element {
	// --- STATES & REFS ---
	// useResizeObserver's types don't accept the nullable refs of React 19
	const contentRef = useRef<HTMLDivElement>(null!);

	// --- HOOKS ---
	const { width } = useResizeObserver({ ref: contentRef });

	return (
		<section>
			<header className="mb-2 flex items-baseline justify-between gap-4">
				<h3 className="font-mono text-sm font-semibold">Result</h3>
				<p className="text-sm text-gray-600">
					Drag the bottom-right corner to resize
					{width !== undefined && ` · ${Math.round(width)}px`}
				</p>
			</header>

			<div className="max-w-full min-w-40 resize overflow-auto border-2 border-black p-4">
				<div ref={contentRef}>{children}</div>
			</div>
		</section>
	);
}

export default ResizablePreview;
