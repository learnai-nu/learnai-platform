/**
 * Single source of truth for the public navigation.
 *
 * The desktop header, the mobile dock and the mobile drawer all read from here,
 * so a link only has to be added once and internal linking stays consistent
 * across every surface (which is what search engines reward).
 */

import { withAudience, type Audience } from '../content/audience';

export interface NavItem {
	label: string;
	description: string;
	href?: string;
	/** Route prefix used to decide whether the item is the current page. */
	section?: string;
	/** Optional `?type=` value that further narrows the active state. */
	type?: string;
}

export interface NavGroup {
	/** Named by content type, so the groups never overlap in meaning. */
	label: string;
	/** Heading inside the open menu panel; defaults to the label. */
	heading?: string;
	intro: string;
	items: NavItem[];
}

export const menuGroups: NavGroup[] = [
	{
		label: 'Nyheder',
		heading: 'Hold dig opdateret',
		intro: 'Ugens AI-nyheder — som tekst, lyd eller mail.',
		items: [
			{ label: 'Nyheder & indsigt', description: 'Det vigtigste fra AI-verdenen', href: '/laer?type=news', section: '/laer', type: 'news' },
			{ label: 'Podcast', description: 'Lyt til ugens AI-overblik', href: '/podcast', section: '/podcast' },
			{ label: 'Ugebrief', description: 'Ugens overblik direkte i indbakken', href: '/ugebrief', section: '/ugebrief' },
			{ label: 'Ressourcer', description: 'Podcasts, bøger og kanaler', href: '/resources', section: '/resources' },
		],
	},
	{
		label: 'Kom i gang',
		heading: 'Brug AI i din hverdag',
		intro: 'Et gratis begynderkursus, guides, prompts og det rigtige værktøj.',
		items: [
			{ label: 'Gratis minikursus', description: 'AI i praksis på cirka en time', href: '/kurser/ai-i-praksis-dit-foerste-kursus', section: '/kurser' },
			{ label: 'Guides til hverdagen', description: 'Madplan, træning og spil til børnene', href: '/laer?type=guide', section: '/laer', type: 'guide' },
			{ label: 'Prompts', description: 'Skabeloner, du kan bruge direkte', href: '/laer?type=prompt', section: '/laer', type: 'prompt' },
			{ label: 'Værktøjer', description: 'Find AI-værktøjet til opgaven', href: '/tools', section: '/tools' },
		],
	},
];

/** Menu for the work entrance. Never rendered while Work is closed. */
export const workMenuGroups: NavGroup[] = [
	{
		label: 'Nyheder',
		heading: 'Hold dig opdateret',
		intro: 'Ugens AI-nyheder — også business og marketing.',
		items: [
			{ label: 'Nyheder & indsigt', description: 'Det vigtigste fra AI-verdenen', href: '/laer?type=news', section: '/laer', type: 'news' },
			{ label: 'Artikler & guides', description: 'Trin-for-trin og forklaringer', href: '/laer?type=knowledge', section: '/laer', type: 'knowledge' },
			{ label: 'Podcast', description: 'Lyt til ugens AI-overblik', href: '/podcast', section: '/podcast' },
			{ label: 'Events', description: 'Konferencer og meetups', href: '/events', section: '/events' },
		],
	},
	{
		label: 'Brug AI på arbejdet',
		intro: 'Eksempler, prompts og værktøjer til konkrete arbejdsopgaver.',
		items: [
			{ label: 'Use cases', description: 'Se hvordan andre bruger AI', href: '/use-cases', section: '/use-cases' },
			{ label: 'Prompts', description: 'Skabeloner, du kan bruge direkte', href: '/laer?type=prompt', section: '/laer', type: 'prompt' },
			{ label: 'Værktøjer', description: 'Find AI-værktøjet til opgaven', href: '/tools', section: '/tools' },
			{ label: 'Ressourcer', description: 'Podcasts, bøger og kanaler', href: '/resources', section: '/resources' },
		],
	},
];

export const englishMenuGroups: NavGroup[] = [
	{
		label: 'AI news',
		intro: 'The most important AI developments, every week.',
		items: [
			{ label: 'News & analysis', description: 'The most important AI developments', href: '/en/learn', section: '/en/learn', type: 'news' },
			{ label: 'Podcast (Danish)', description: 'Listen to the weekly AI overview', href: '/podcast', section: '/podcast' },
			{ label: 'Weekly brief (Danish)', description: 'Weekly overview by email', href: '/ugebrief', section: '/ugebrief' },
			{ label: 'Resources', description: 'Podcasts, books and channels', href: '/en/resources', section: '/en/resources' },
		],
	},
	{
		label: 'Use AI',
		intro: 'Choose a useful tool or start from a ready-made prompt.',
		items: [
			{ label: 'AI tools', description: 'Find the right tool for the task', href: '/en/tools', section: '/en/tools' },
			{ label: 'Prompts', description: 'Danish prompt library', href: '/laer?type=prompt', section: '/laer', type: 'prompt' },
		],
	},
];

/** The primary CTA reused by header, dock and drawer. */
export const primaryCta = {
	label: 'Find en prompt',
	href: '/laer?type=prompt',
} as const;

export const englishPrimaryCta = {
	label: 'Explore in English',
	href: '/en/learn',
} as const;

export type DockIcon = 'learn' | 'courses' | 'tools' | 'start' | 'menu';

export interface DockItem {
	label: string;
	icon: DockIcon;
	href?: string;
	section?: string;
	type?: string;
}

/**
 * The thumb-reachable bar at the bottom of the mobile viewport. Four
 * destinations plus the menu — more than that and the targets get too small.
 */
export const dockItems: DockItem[] = [
	{ label: 'Nyheder', icon: 'learn', href: '/laer?type=news', section: '/laer' },
	{ label: 'Kursus', icon: 'courses', href: '/kurser/ai-i-praksis-dit-foerste-kursus', section: '/kurser' },
	{ label: primaryCta.label, icon: 'start', href: primaryCta.href, section: primaryCta.href },
	{ label: 'Værktøjer', icon: 'tools', href: '/tools', section: '/tools' },
	{ label: 'Menu', icon: 'menu' },
];

export const englishDockItems: DockItem[] = [
	{ label: 'Learn', icon: 'learn', href: '/en/learn', section: '/en/learn' },
	{ label: 'Podcast', icon: 'courses', href: '/podcast', section: '/podcast' },
	{ label: englishPrimaryCta.label, icon: 'start', href: englishPrimaryCta.href, section: englishPrimaryCta.href },
	{ label: 'Tools', icon: 'tools', href: '/en/tools', section: '/en/tools' },
	{ label: 'Menu', icon: 'menu' },
];

const workNavigation = {
	menuGroups: workMenuGroups.map((group) => ({
		...group,
		items: group.items.map((item) => ({ ...item, href: item.href && withAudience(item.href, 'work') })),
	})),
	primaryCta: { label: primaryCta.label, href: withAudience(primaryCta.href, 'work') },
	dockItems: dockItems.map((item) => item.icon === 'courses'
		? { label: 'Use cases', icon: item.icon, href: '/use-cases', section: '/use-cases' }
		: { ...item, href: item.href && withAudience(item.href, 'work') }),
};

export function navigationForLocale(locale: 'da' | 'en' = 'da', audience: Audience = 'private') {
	if (locale === 'da' && audience === 'work') return workNavigation;
	return locale === 'en'
		? { menuGroups: englishMenuGroups, primaryCta: englishPrimaryCta, dockItems: englishDockItems }
		: { menuGroups, primaryCta, dockItems };
}

/**
 * The person behind LearnAI, shown at the top of the mobile drawer.
 *
 * Trust is the first thing a visitor looks for on a learning site, so the
 * profile sits above the navigation itself — and it feeds the `Person` node in
 * the structured data, so the same claim is machine-readable.
 */
export const siteAuthor = {
	name: 'Jesper Schneider',
	role: 'Digitale produkter & AI',
	summary: 'Står bag LearnAI og har arbejdet med digitale produkter i 25+ år.',
	/** Personal presentation on LearnAI itself, so readers stay on the site. /om is LearnAI's mission page. */
	href: '/om-mig',
	initials: 'JS',
	/** Square placeholder used for avatars until a new portrait is ready (public/om/). */
	image: '/om/portraet-placeholder.svg',
	sameAs: ['https://jesperschneider.dk/', 'https://www.linkedin.com/in/jesperschneider/'],
	/** Credentials rendered as badges and as `hasCredential` in the Person node. */
	credentials: ['AI i praksis', 'Digitale produkter', 'E-commerce'],
	/** Topical authority signals for the `knowsAbout` property. */
	knowsAbout: [
		'Kunstig intelligens',
		'Generativ AI',
		'Prompt engineering',
		'AI-strategi',
		'Digital transformation',
		'Kompetenceudvikling',
	],
} as const;

export interface ActiveStateInput {
	pathname: string;
	/** Value of the `type` search parameter on the current request. */
	currentType?: string | null;
}

export function isNavItemActive(item: NavItem | DockItem, { pathname, currentType }: ActiveStateInput): boolean {
	if (!item.section) return false;
	const inSection = pathname === item.section || pathname.startsWith(`${item.section}/`);
	if (!inSection) return false;
	if (item.type === 'knowledge') return !currentType || ['knowledge', 'article', 'guide'].includes(currentType);
	if (item.type === 'prompt' || item.type === 'news') return currentType === item.type;
	return true;
}

export function isNavGroupActive(group: NavGroup, state: ActiveStateInput): boolean {
	return group.items.some((item) => isNavItemActive(item, state));
}
