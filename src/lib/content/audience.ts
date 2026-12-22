/**
 * LearnAI has two entrances: /privat and /arbejde. Every content row carries an
 * `audience` array, and a row can belong to both.
 *
 * Work is closed by two independent locks during the notice period:
 *  1. WORK_AUDIENCE_ENABLED below hides the entrance, its routes and its links.
 *  2. private.audience_settings.work_enabled makes RLS withhold work-only rows.
 * Both must be opened on purpose; see docs/notice-period.md.
 */
export const WORK_AUDIENCE_ENABLED: boolean = false;

export const audiences = ['private', 'work'] as const;
export type Audience = (typeof audiences)[number];

export const audienceLabels: Record<Audience, string> = { private: 'Private', work: 'Work' };

/** Query parameter that keeps a visitor in the work entrance on shared pages. */
const AUDIENCE_PARAM = 'til';
const WORK_PARAM_VALUE = 'arbejde';
const WORK_ONLY_ROUTES = ['/arbejde', '/use-cases', '/events'];

/** Audiences a visitor may read at all; used on detail pages and search. */
export const visibleAudiences: Audience[] = WORK_AUDIENCE_ENABLED ? [...audiences] : ['private'];

/** Which entrance a request belongs to. Always private while Work is closed. */
export function audienceFromUrl(url: URL, workEnabled = WORK_AUDIENCE_ENABLED): Audience {
	if (!workEnabled) return 'private';
	const path = url.pathname.replace(/^\/demo-site(?=\/|$)/, '');
	if (WORK_ONLY_ROUTES.some((route) => path === route || path.startsWith(`${route}/`))) return 'work';
	return url.searchParams.get(AUDIENCE_PARAM) === WORK_PARAM_VALUE ? 'work' : 'private';
}

/** Keeps the chosen entrance when linking to a page that both audiences share. */
export function withAudience(href: string, audience: Audience) {
	if (audience !== 'work' || WORK_ONLY_ROUTES.includes(href)) return href;
	const [path, query = ''] = href.split('?');
	const params = new URLSearchParams(query);
	params.set(AUDIENCE_PARAM, WORK_PARAM_VALUE);
	return `${path}?${params}`;
}
