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
	week: 51,
	year: 2026,
	period: '14.–20. december 2026',
	datePublished: '2026-12-21',
	durationSeconds: 259.604898,
	audioUrl: '/audio/news/2026/week-51/Podcast_Uge51_DA.mp3',
	title: 'AI-nyheder uge 51: AI-angreb rammer bredt',
	headline: 'AI-angreb rammer bredt',
	topics: [
		{
			label: 'Headlines & launches',
			title: 'Styr computeren med stemmen og billigere Gemini-kode',
			text: 'OpenAI lancerede Skydive til stemmestyring af Mac, og Google lancerede Gemini Helium med over 40 % færre output-tokens.',
			href: '/laer/uge-51-headlines-and-launches',
		},
		{
			label: 'Deep dives & analysis',
			title: 'AI-angreb rammer bredt',
			text: 'AI-drevne hackere ramte NASA og omkring 80 amerikanske myndigheder, mens milliarder strømmer til AI-sikkerhed.',
			href: '/laer/uge-51-deep-dives-and-analysis',
		},
		{
			label: 'Marketing',
			title: 'Musik, video og dubbing på 90 sprog',
			text: 'Google lancerede Lyria 4, og ElevenLabs Dubbing v2.5 oversætter video til over 90 sprog med talerens egen stemme.',
			href: '/laer/uge-51-marketing',
		},
		{
			label: 'Business',
			title: 'Databricks rejser milliarder, og stater sagsøger AI-selskaber',
			text: 'Databricks rejste 4 mia. dollar, og fire amerikanske delstater kræver uafhængig sikkerhedskontrol af AI-modeller.',
			href: '/laer/uge-51-business',
		},
	],
};

/** "7 min." style label for a duration in seconds. */
export function formatMinutes(seconds: number): string {
	return `${Math.round(seconds / 60)} min.`;
}

/**
 * During the notice period the business and marketing tracks are not shown
 * (their articles are unpublished), so links to them are left out as well.
 */
const NOTICE_PERIOD_HIDDEN_TRACKS = new Set(['business', 'marketing']);

export function visibleTopics(topics: EpisodeTopic[]) {
	return topics.filter((topic) => !NOTICE_PERIOD_HIDDEN_TRACKS.has(topic.label.trim().toLowerCase()));
}
