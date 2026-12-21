/**
 * Only the free starter course is shown on the site. Every other course —
 * including drafts that might later be published — stays hidden from the
 * course and lesson routes, so nothing paid can be shown or linked by accident.
 */
export const FREE_COURSE_SLUG = 'ai-i-praksis-dit-foerste-kursus';

export function isFreeCourseSlug(slug: string | undefined): slug is typeof FREE_COURSE_SLUG {
	return slug === FREE_COURSE_SLUG;
}

export function freeCoursePath(lessonSlug?: string) {
	return lessonSlug ? `/kurser/${FREE_COURSE_SLUG}/lektioner/${lessonSlug}` : `/kurser/${FREE_COURSE_SLUG}`;
}

export interface CourseLesson {
	id: string;
	slug: string;
	title: string;
	moduleSortOrder: number;
	lessonSortOrder: number;
}

export function sortCourseLessons<T extends CourseLesson>(lessons: T[]) {
	return [...lessons].sort(
		(a, b) =>
			a.moduleSortOrder - b.moduleSortOrder ||
			a.lessonSortOrder - b.lessonSortOrder ||
			a.id.localeCompare(b.id),
	);
}

export interface LessonBlock {
	type: string;
	text?: string;
	items?: string[];
}

/** Lesson bodies are stored as `{ blocks: [...] }`; unknown block types are dropped. */
export function parseLessonBlocks(body: unknown): LessonBlock[] {
	if (!body || typeof body !== 'object' || !('blocks' in body)) return [];
	const blocks = (body as { blocks?: unknown }).blocks;
	if (!Array.isArray(blocks)) return [];

	return blocks.flatMap((block) => {
		if (!block || typeof block !== 'object' || !('type' in block) || typeof block.type !== 'string') return [];
		if (!['paragraph', 'heading', 'checklist', 'callout', 'example'].includes(block.type)) return [];
		const value = block as Record<string, unknown>;
		return [{
			type: block.type,
			text: typeof value.text === 'string' ? value.text : undefined,
			items: Array.isArray(value.items) ? value.items.filter((item): item is string => typeof item === 'string') : undefined,
		}];
	});
}
