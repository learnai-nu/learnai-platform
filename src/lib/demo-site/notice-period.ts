/**
 * Sections closed during the notice period (agreement of 1 December 2026):
 * nothing aimed at businesses, leaders or professional use may be shown, not
 * even in the private demo. The matching content in Supabase is unpublished as
 * well (backup in private.notice_period_backup); these routes are closed here
 * so a stale link cannot open them.
 */
export const NOTICE_PERIOD_CLOSED = [
	'/use-cases',
	'/events',
	// The English section is written for professional use throughout.
	'/en',
	'/arbejdskompas',
	'/mentor',
	'/virksomheder',
	'/api/ai',
];

export function isNoticePeriodClosed(pathname: string) {
	return NOTICE_PERIOD_CLOSED.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}
