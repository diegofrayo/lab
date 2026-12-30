import type { ReactNode } from "react";

export type GridExample = {
	id: string;
	title: string;
	description: string;
	preview: ReactNode;
};

export type GridTopic = {
	name: string;
	examples: GridExample[];
};

export type ExampleCode = {
	tsxHtml: string;
	cssHtml: string;
};

export type ExampleCodeById = Record<string, ExampleCode>;
