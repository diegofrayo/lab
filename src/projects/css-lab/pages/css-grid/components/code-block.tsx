import type { JSX } from "react";

type CodeBlockProps = {
	/** Highlighted code. It's rendered as HTML, so it must come from a trusted source */
	codeHtml: string;
	title: string;
};

function CodeBlock({ codeHtml, title }: CodeBlockProps): JSX.Element {
	return (
		<section className="min-w-0">
			<h3 className="mb-2 font-mono text-sm font-semibold">{title}</h3>
			<pre className="h-80 overflow-auto rounded bg-neutral-900 p-4 text-sm tab-2 text-neutral-100">
				<code dangerouslySetInnerHTML={{ __html: codeHtml }} />
			</pre>
		</section>
	);
}

export default CodeBlock;
