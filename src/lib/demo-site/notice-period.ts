import { WORK_AUDIENCE_ENABLED } from '../content/audience';

/**
 * Sections closed during the notice period (agreement of 1 December 2026):
 * nothing aimed at businesses, leaders or professional use may be shown, not
 * even in the private demo. The matching content in Supabase is unpublished and
 * tagged `work` as well; these routes are closed here so a stale link cannot
 * open them. They follow the Work switch in src/lib/content/audience.ts.
 */
export const NOTICE_PERIOD_CLOSED = [
	'/arbejde',
	'/use-cases',
	'/events',
	// The English section is written for professional use throughout.
	'/en',
	'/arbejdskompas',
	'/mentor',
	'/virksomheder',
	'/api/ai',
];

export function isNoticePeriodClosed(pathname: string, workEnabled = WORK_AUDIENCE_ENABLED) {
	if (workEnabled) return false;
	return NOTICE_PERIOD_CLOSED.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}
