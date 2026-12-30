import { faker } from "@faker-js/faker/locale/es";
import type { LucideIcon } from "lucide-react";
import {
	ChevronDown,
	ChevronUp,
	CircleUserRound,
	Clock,
	Ellipsis,
	History,
	House,
	ListVideo,
	Play,
	Radio,
	SquarePlay,
	Zap,
} from "lucide-react";

// --- CONSTANTS ---

export const SIDEBAR_LINKS: SidebarLink[] = [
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

export const FOOTER_LINKS = ["Términos", "Privacidad", "Más"];

// prettier-ignore
export const TAGS = [
	"Todo", "Música", "CONMEBOL Libertadores", "En directo", "Atlético Nacional", "Mixes", "Liga Dimayor",
	"Pódcasts", "Rock de Argentina", "River Plate", "La Liga", "Boca Juniors", "Salsa", "Industria musical",
	"Pop latino", "Selección de fútbol de Argentina", "Gaming", "Comedia", "Programación", "Subidos recientemente",
];

const COLORS = ["bg-rose-700", "bg-amber-600", "bg-emerald-700", "bg-sky-700", "bg-violet-700"];
export const BADGE_ICONS: Partial<Record<VideoKind, LucideIcon>> = { live: Radio, mix: Play };
const VIDEO_KINDS: VideoKind[] = ["live", "mix", "video", "mix", "video", "video", "mix", "video"];
export const VIDEOS = createVideos(24);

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

export type VideoKind = "live" | "mix" | "video";

export type Video = Record<"id" | "title" | "author" | "details" | "badge" | "color", string> & {
	kind: VideoKind;
};

export type SidebarLink = {
	label: string;
	icon: LucideIcon;
	isActive?: boolean;
	trailingIcon?: LucideIcon;
	children?: SidebarLink[];
};
