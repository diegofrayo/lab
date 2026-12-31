import type { JSX } from "react";
import cn from "cnfast";
import {
	ChevronRight,
	CircleCheck,
	EllipsisVertical,
	Image as ImageIcon,
	Menu,
	SquarePlay,
	User,
} from "lucide-react";

import Advertisements from "./components/advertisements";
import Footer from "./components/footer";
import {
	BADGE_ICONS,
	FOOTER_LINKS,
	SIDEBAR_LINKS,
	TAGS,
	VIDEOS,
	type SidebarLink,
	type Video,
} from "./layout-training.data";

// Practice version: same content as "index-final.tsx", without the layout classes (display, grid, flex,
// gap, position, alignment, overflow, and the size and spacing of the containers).

function LayoutTraining(): JSX.Element {
	// WITHOUT TEMPLATE AREAS
	const classes = {
		container: cn(
			"grid h-screen grid-cols-1 grid-rows-[56px_1fr_auto] bg-white text-neutral-950 lg:grid-cols-[240px_1fr] xl:grid-cols-[240px_1fr_240px]",
		),
		header: cn("grid grid-cols-[auto_auto_auto] justify-start gap-4", [
			"col-[1/4]",
			"col-[1/-1]",
			"col-span-full",
		]),
		sidebar: cn(["grid-rows-[1fr_auto] lg:grid"], "hidden"),
		main: cn(
			"lg:col-[2/2] lg:row-[2/2]",
			"px-4 lg:pr-2 lg:pl-5",
			"grid min-h-0 min-w-0 grid-cols-1 grid-rows-[auto_minmax(0,1fr)] gap-4",
		),
		tags: cn("grid grid-cols-1"),
		videos: cn(
			"grid grid-cols-1 gap-x-4 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4",
			"overflow-y-auto pt-2 pb-10",
		),
		advertisements: cn("xl:block"),
		footer: cn("bg-black p-4 text-center text-white", ["xl:col-[1/4]", "col-[1/-1]", "col-span-full"]),
	};

	// WITH TEMPLATE AREAS
	// const classes = {
	// 	container: cn(
	// 		"grid h-screen grid-rows-[56px_1fr_auto] bg-white text-neutral-950 lg:grid-cols-[240px_1fr] xl:grid-cols-[240px_1fr_240px]",
	// 		"[grid-template-areas:'header_header''main_main''footer_footer'] lg:[grid-template-areas:'header_header''sidebar_main''footer_footer'] xl:[grid-template-areas:'header_header_header''sidebar_main_advertisements''footer_footer_footer']",
	// 	),
	// 	header: cn("grid grid-cols-[auto_auto] justify-start gap-4", ["h-14 [grid-area:header]"]),
	// 	sidebar: cn(["grid-rows-[1fr_auto] [grid-area:sidebar] lg:grid"], "hidden"),
	// 	main: cn("[grid-area:main]", "px-4 lg:pr-2 lg:pl-5", "grid min-h-0 min-w-0 gap-4"),
	// 	tags: cn("grid grid-cols-1"),
	// 	videos: cn(
	// 		"grid grid-cols-1 gap-x-4 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4",
	// 		"overflow-y-auto pt-2 pb-10",
	// 	),
	// 	advertisements: cn("[grid-area:advertisements] xl:block"),
	// 	footer: cn("bg-black p-4 text-center text-white", ["[grid-area:footer]"]),
	// };

	return (
		<div className={classes.container}>
			<Header className={classes.header} />
			<Sidebar className={classes.sidebar} />
			<main className={classes.main}>
				<Tags className={classes.tags} />
				<section
					aria-label="Videos"
					className={classes.videos}
				>
					{VIDEOS.map((video) => (
						<VideoCard
							key={video.id}
							video={video}
						/>
					))}
				</section>
			</main>
			<Advertisements className={classes.advertisements} />
			<Footer className={classes.footer} />
		</div>
	);
}

export default LayoutTraining;

// --- COMPONENTS ---

function Header({ className }: { className?: string }): JSX.Element {
	const classes = {
		container: cn("bg-white px-3", className),
	};

	return (
		<header className={classes.container}>
			<button
				aria-label="Menú"
				className="w-auto cursor-pointer rounded-full p-2 hover:bg-neutral-100"
			>
				<Menu className="size-6" />
			</button>
			<a
				href="#"
				className="grid grid-cols-[auto_1fr] items-center gap-1 text-xl font-bold tracking-tighter"
			>
				<SquarePlay className="size-8 fill-red-600 text-white" />
				<span>YouTube</span>
			</a>
		</header>
	);
}

function Sidebar({ className }: { className?: string }): JSX.Element {
	const classes = {
		container: cn("px-2 py-1.5", className),
	};

	return (
		<aside className={classes.container}>
			<nav aria-label="Principal">
				<ul className="grid gap-1">
					{SIDEBAR_LINKS.map((link) => (
						<li key={link.label}>
							<SidebarItem link={link} />
							{link.children && (
								<ul className="mt-1 ml-4 grid gap-1 rounded-bl-xl border-l border-neutral-300">
									{link.children.map((child) => (
										<li key={child.label}>
											<SidebarItem link={child} />
										</li>
									))}
								</ul>
							)}
						</li>
					))}
				</ul>
			</nav>
			<footer className="flex gap-2 px-3 py-2 text-sm font-medium text-neutral-600">
				{FOOTER_LINKS.map((label) => (
					<a
						key={label}
						href="#"
					>
						{label}
					</a>
				))}
			</footer>
		</aside>
	);
}

function SidebarItem({ link }: { link: SidebarLink }): JSX.Element {
	const classes = {
		link: cn(
			"rounded-full px-3 py-2 text-sm hover:bg-neutral-100",
			link.isActive && "bg-neutral-100 font-medium",
			"grid grid-cols-[auto_1fr_auto] items-center gap-5",
		),
	};

	return (
		<a
			href="#"
			className={classes.link}
		>
			<link.icon className="size-6" />
			<span className="truncate">{link.label}</span>
			{link.trailingIcon && <link.trailingIcon className="size-5" />}
		</a>
	);
}

function Tags({ className }: { className?: string }): JSX.Element {
	const classes = {
		container: cn("relative bg-white py-2", className),
		list: cn("flex w-full scrollbar-none gap-3 overflow-x-auto"),
	};

	return (
		<div className={classes.container}>
			<ul className={classes.list}>
				{TAGS.map((tag, index) => (
					<Tag
						key={tag}
						label={tag}
						isActive={index === 0}
					/>
				))}
			</ul>
			<button
				aria-label="Siguiente"
				className="absolute top-0 right-0 bottom-0 flex w-12 cursor-pointer items-center justify-end bg-linear-to-l from-white from-60% to-transparent"
			>
				<ChevronRight className="size-6" />
			</button>
		</div>
	);
}

function Tag({ label, isActive }: { label: string; isActive: boolean }): JSX.Element {
	const classes = {
		button: cn(
			"cursor-pointer rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap",
			isActive ? "bg-neutral-950 text-white" : "bg-neutral-100 hover:bg-neutral-200",
		),
	};

	return (
		<li>
			<button className={classes.button}>{label}</button>
		</li>
	);
}

function VideoCard({ video }: { video: Video }): JSX.Element {
	const isMix = video.kind === "mix";
	const isLive = video.kind === "live";
	const classes = {
		info: cn(
			"relative grid items-start gap-2",
			isMix ? "grid-cols-[1fr_24px]" : "grid-cols-[max-content_minmax(0,1fr)_24px] pl-0.5",
			isLive && "rounded-b-xl bg-amber-50",
		),
		avatar: cn(
			"flex size-9 items-center justify-center rounded-full text-white",
			video.color,
			isLive && "ring-2 ring-red-600",
		),
	};

	return (
		<article className="flex aspect-video flex-col gap-3">
			<Thumbnail video={video} />
			<div className={classes.info}>
				{!isMix && (
					<div className={classes.avatar}>
						<User className="size-5" />
					</div>
				)}
				<div className="flex flex-col gap-1">
					<h2 className="line-clamp-2 leading-snug font-medium">{video.title}</h2>
					<p className="flex flex-wrap items-center gap-x-1.5 text-sm text-neutral-600">
						<span>{video.author}</span>
						{video.kind === "video" && <CircleCheck className="size-3.5" />}
						<span>{video.details}</span>
					</p>
				</div>
				<button
					aria-label="Más opciones"
					className="cursor-pointer"
				>
					<EllipsisVertical className="size-5" />
				</button>
			</div>
		</article>
	);
}

function Thumbnail({ video }: { video: Video }): JSX.Element {
	const BadgeIcon = BADGE_ICONS[video.kind];
	const classes = {
		stack: cn("absolute -top-2 rounded-t-xl opacity-50", video.color, "inset-x-3 h-4"),
		image: cn(
			"relative flex aspect-video items-center justify-center rounded-xl text-white/60 ring-1 ring-white",
			video.color,
		),
		badge: cn(
			"absolute right-2 bottom-2 flex items-center gap-1 rounded px-1.5 py-0.5 text-xs font-medium text-white",
			video.kind === "live" ? "bg-red-600" : "bg-black/70",
		),
	};

	return (
		<div className="relative">
			{video.kind === "mix" && <div className={classes.stack} />}
			<div className={classes.image}>
				<ImageIcon className="size-12" />
				<span className={classes.badge}>
					{BadgeIcon && <BadgeIcon className="size-3" />}
					{video.badge}
				</span>
			</div>
		</div>
	);
}
