import type { JSX } from "react";

import "./styles.css";

function GridTemplateAreas(): JSX.Element {
	return (
		<div className="grid-template-areas">
			<div className="layout">
				<header className="layout-header">header</header>
				<nav className="layout-nav">nav</nav>
				<section className="layout-main">main</section>
				<aside className="layout-aside">aside</aside>
				<footer className="layout-footer">footer</footer>
			</div>
		</div>
	);
}

export default GridTemplateAreas;
