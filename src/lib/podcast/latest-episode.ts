/**
 * The current weekly podcast episode — the single place to update each week.
 *
 * Read by /podcast and by the homepage's "Denne uge" section, so the week
 * number, audio file and the week's four reading tracks never drift apart.
 */

export interface EpisodeTopic {
	label: string;
	title: string;
	text: string;
	href: string;
}

export interface WeeklyEpisode {
	week: number;
	year: number;
	period: string;
	datePublished: string;
	durationSeconds: number;
	audioUrl: string;
	/** Full episode title used in structured data and the player. */
	title: string;
	/** The editorial headline shown on the page. */
	headline: string;
	topics: EpisodeTopic[];
}

export const latestEpisode: WeeklyEpisode = {
	week: 48,
	year: 2026,
	period: '23.–29. november 2026',
	datePublished: '2026-11-30',
	durationSeconds: 204.59102,
	audioUrl: '/audio/news/2026/week-48/Podcast_Uge48_DA.mp3',
	title: 'AI-nyheder uge 48: Black Friday – AI-kunderne købte oftere',
	headline: 'Black Friday: AI-kunderne købte oftere',
	topics: [
		{
			label: 'Headlines & launches',
			title: 'Video på 30 sekunder og apps uden kode',
			text: 'Sand AI lancerede MAGI-2 med op til 30 sekunders video, og Claude kan nu gøre artefakter til Mac- og Windows-apps.',
			href: '/laer/uge-48-headlines-and-launches',
		},
		{
			label: 'Deep dives & analysis',
			title: 'Når AI-assistenten kan læse din skærm',
			text: 'Signal blokerer AI-assistenter, der læser skærmen – for når AI sidder i styresystemet, hjælper krypteringen ikke.',
			href: '/laer/uge-48-deep-dives-and-analysis',
		},
		{
			label: 'Marketing',
			title: 'Black Friday: AI-kunderne købte oftere',
			text: 'Trafikken fra AI-tjenester til amerikanske webshops fordobledes, og de besøgende konverterede 68 % bedre ifølge Adobe.',
			href: '/laer/uge-48-marketing',
		},
		{
			label: 'Business',
			title: 'Nu tæller enhedsøkonomien',
			text: 'Sierra rejste 1,75 mia. dollar på betaling pr. løst opgave, og EU planlægger en fond på op til 50 mia. euro.',
			href: '/laer/uge-48-business',
		},
	],
};

/** "7 min." style label for a duration in seconds. */
export function formatMinutes(seconds: number): string {
	return `${Math.round(seconds / 60)} min.`;
}
