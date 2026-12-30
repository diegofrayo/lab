import type { JSX } from "react";
import { faker } from "@faker-js/faker/locale/es";
import cn from "cnfast";
import {
	ChevronDown,
	ChevronRight,
	ChevronUp,
	CircleCheck,
	CircleUserRound,
	Clock,
	Ellipsis,
	EllipsisVertical,
	History,
	House,
	Image as ImageIcon,
	ListVideo,
	Menu,
	Play,
	Radio,
	SquarePlay,
	User,
	Zap,
	type LucideIcon,
} from "lucide-react";

function LayoutTrainingFinal(): JSX.Element {
	return (
		<div className="grid min-h-screen grid-rows-[56px_1fr] bg-white text-neutral-950 lg:grid-cols-[240px_minmax(0,1fr)]">
			<Header />
			<Sidebar />
			<main className="min-w-0 px-4 pb-10 lg:pr-2 lg:pl-5">
				<Tags />
				<section
					aria-label="Videos"
					className="mt-6 grid grid-cols-1 gap-x-4 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
				>
					{VIDEOS.map((video) => (
						<VideoCard
							key={video.id}
							video={video}
						/>
					))}
				</section>
			</main>
		</div>
	);
}

export default LayoutTrainingFinal;

// --- COMPONENTS ---

function Header({ className }: { className?: string }): JSX.Element {
	const classes = {
		container: cn("sticky top-0 z-20 col-span-full flex items-center gap-4 bg-white px-3", className),
	};

	return (
		<header className={classes.container}>
			<button
				aria-label="Menú"
				className="cursor-pointer rounded-full p-2 hover:bg-neutral-100"
			>
				<Menu className="size-6" />
			</button>
			<a
				href="#"
				className="flex items-center gap-1 text-xl font-bold tracking-tighter"
			>
				<SquarePlay className="size-8 fill-red-600 text-white" />
				<span>YouTube</span>
			</a>
		</header>
	);
}

function Sidebar({ className }: { className?: string }): JSX.Element {
	const classes = {
		container: cn(
			"sticky top-14 hidden h-[calc(100vh-56px)] grid-rows-[1fr_auto] overflow-y-auto px-2 py-1.5 lg:grid",
			className,
		),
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
			"grid grid-cols-[24px_minmax(0,1fr)_auto] items-center gap-5 rounded-full px-3 py-2 text-sm hover:bg-neutral-100",
			link.isActive && "bg-neutral-100 font-medium",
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
		container: cn("sticky top-14 z-10 bg-white py-2", className),
	};

	return (
		<div className={classes.container}>
			<ul className="flex scrollbar-none gap-3 overflow-x-auto pr-12">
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
				className="absolute inset-y-0 right-0 flex w-12 cursor-pointer items-center justify-end bg-linear-to-l from-white from-60% to-transparent"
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
		<li className="shrink-0">
			<button className={classes.button}>{label}</button>
		</li>
	);
}

function VideoCard({ video }: { video: Video }): JSX.Element {
	const isMix = video.kind === "mix";
	const isLive = video.kind === "live";
	const classes = {
		info: cn(
			"mt-3 grid items-start gap-2",
			isMix ? "grid-cols-[minmax(0,1fr)_24px]" : "grid-cols-[36px_minmax(0,1fr)_24px] pl-0.5",
			isLive && "rounded-b-xl bg-amber-50",
		),
		avatar: cn(
			"grid size-9 place-items-center rounded-full text-white",
			video.color,
			isLive && "ring-2 ring-red-600",
		),
	};

	return (
		<article>
			<Thumbnail video={video} />
			<div className={classes.info}>
				{!isMix && (
					<div className={classes.avatar}>
						<User className="size-5" />
					</div>
				)}
				<div>
					<h2 className="line-clamp-2 leading-snug font-medium">{video.title}</h2>
					<p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-sm text-neutral-600">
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
		stack: cn("absolute inset-x-3 -top-2 h-4 rounded-t-xl opacity-50", video.color),
		image: cn(
			"relative grid aspect-video place-items-center rounded-xl text-white/60 ring-1 ring-white",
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

// --- CONSTANTS ---

const SIDEBAR_LINKS: SidebarLink[] = [
	{ label: "Inicio", icon: House, isActive: true },
	{ label: "Shorts", icon: Zap },
	{
		label: "Tú",
		icon: CircleUserRound,
		trailingIcon: ChevronUp,
		children: [
			{ label: "Historial", icon: History },
			{ label: "Listas de reproducción", icon: ListVideo },
			{ label: "Ver más tarde", icon: Clock },
		],
	},
	{ label: "Suscripciones", icon: SquarePlay, trailingIcon: ChevronDown },
	{ label: "Más", icon: Ellipsis, trailingIcon: ChevronDown },
];

const FOOTER_LINKS = ["Términos", "Privacidad", "Más"];

// prettier-ignore
const TAGS = [
	"Todo", "Música", "CONMEBOL Libertadores", "En directo", "Atlético Nacional", "Mixes", "Liga Dimayor",
	"Pódcasts", "Rock de Argentina", "River Plate", "La Liga", "Boca Juniors", "Salsa", "Industria musical",
	"Pop latino", "Selección de fútbol de Argentina", "Gaming", "Comedia", "Programación", "Subidos recientemente",
];

const COLORS = ["bg-rose-700", "bg-amber-600", "bg-emerald-700", "bg-sky-700", "bg-violet-700"];
const BADGE_ICONS: Partial<Record<VideoKind, LucideIcon>> = { live: Radio, mix: Play };
const VIDEO_KINDS: VideoKind[] = ["live", "mix", "video", "mix", "video", "video", "mix", "video"];
const VIDEOS = createVideos(24);

// --- UTILS ---

function createVideos(total: number): Video[] {
	// Fixed seed: both versions of the page show the same videos, so they can be compared
	faker.seed(2026);

	return Array.from({ length: total }, (_, index) => {
		const kind = VIDEO_KINDS[index % VIDEO_KINDS.length] ?? "video";
		const views = faker.number.int({ min: 2, max: 900 });
		const minutes = faker.number.int({ min: 1, max: 59 });
		const seconds = faker.number.int({ min: 10, max: 59 });
		const details = {
			live: `${views} usuarios`,
			mix: "Lista de reproducción",
			video: `${views} K · hace ${faker.number.int({ min: 2, max: 11 })} meses`,
		};
		const badges = { live: "EN DIRECTO", mix: "Mix", video: `${minutes}:${seconds}` };

		return {
			id: faker.string.uuid(),
			kind,
			title: faker.lorem.sentence({ min: 4, max: 14 }),
			author: kind === "mix" ? faker.music.artist() : faker.company.name(),
			details: details[kind],
			badge: badges[kind],
			color: faker.helpers.arrayElement(COLORS),
		};
	});
}

// --- TYPES ---

type VideoKind = "live" | "mix" | "video";

type Video = Record<"id" | "title" | "author" | "details" | "badge" | "color", string> & {
	kind: VideoKind;
};

type SidebarLink = {
	label: string;
	icon: LucideIcon;
	isActive?: boolean;
	trailingIcon?: LucideIcon;
	children?: SidebarLink[];
};
