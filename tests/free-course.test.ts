import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
	FREE_COURSE_SLUG,
	freeCoursePath,
	isFreeCourseSlug,
	parseLessonBlocks,
	sortCourseLessons,
} from '../src/lib/learning/free-course';

const coursePage = readFileSync(new URL('../src/pages/kurser/[slug].astro', import.meta.url), 'utf8');
const lessonPage = readFileSync(
	new URL('../src/pages/kurser/[courseSlug]/lektioner/[lessonSlug].astro', import.meta.url),
	'utf8',
);
const styles = readFileSync(new URL('../src/styles/course-experience.css', import.meta.url), 'utf8');

describe('free course routes', () => {
	it('only allows the free starter course', () => {
		expect(isFreeCourseSlug(FREE_COURSE_SLUG)).toBe(true);
		expect(isFreeCourseSlug('ai-for-ledere')).toBe(false);
		expect(isFreeCourseSlug('ai-i-arbejdet')).toBe(false);
		expect(isFreeCourseSlug(undefined)).toBe(false);
		expect(freeCoursePath()).toBe('/kurser/ai-i-praksis-dit-foerste-kursus');
		expect(freeCoursePath('start')).toBe('/kurser/ai-i-praksis-dit-foerste-kursus/lektioner/start');
	});

	it('keeps both pages behind the private demo and limited to a free, published course', () => {
		for (const page of [coursePage, lessonPage]) {
			expect(page).toContain("if (!Astro.locals.demoSite) return Astro.redirect('/', 302);");
			expect(page).toContain('isFreeCourseSlug');
			expect(page).toContain(".eq('status', 'published')");
			expect(page).toContain('Number(course.price_dkk) !== 0');
			expect(page).toContain('noindex');
			expect(page).toContain('createServerSupabaseClient');
			expect(page).not.toContain('SERVICE_ROLE');
		}
	});

	it('contains no sales, pricing or business copy', () => {
		for (const source of [coursePage, lessonPage, styles]) {
			expect(source).not.toMatch(/tekniq|ambassad|medlemsvirksomhed|venteliste|waitlist|intropris|ai-i-arbejdet|ai-for-ledere|formatPrice|course-intro-offer|challenge-coach/i);
		}
	});

	it('keeps the copyable prompt workbench with a manual fallback', () => {
		expect(lessonPage).toContain('data-prompt-workbench');
		expect(lessonPage).toContain('navigator.clipboard.writeText(prompt)');
		expect(lessonPage).toContain('Markér teksten og kopiér den manuelt.');
		expect(lessonPage).toContain('aria-label="Navigér mellem lektioner"');
	});
});

describe('lesson helpers', () => {
	it('sorts lessons by module and lesson order', () => {
		const sorted = sortCourseLessons([
			{ id: 'c', slug: 'c', title: 'C', moduleSortOrder: 20, lessonSortOrder: 10 },
			{ id: 'b', slug: 'b', title: 'B', moduleSortOrder: 10, lessonSortOrder: 20 },
			{ id: 'a', slug: 'a', title: 'A', moduleSortOrder: 10, lessonSortOrder: 10 },
		]);
		expect(sorted.map((lesson) => lesson.id)).toEqual(['a', 'b', 'c']);
	});

	it('drops call-to-action and unknown blocks from lesson bodies', () => {
		const blocks = parseLessonBlocks({
			blocks: [
				{ type: 'paragraph', text: 'Hej' },
				{ type: 'cta', title: 'Køb', text: 'Køb kurset', href: '/kurser/ai-i-arbejdet', label: 'Køb' },
				{ type: 'checklist', items: ['a', 2, 'b'] },
				{ type: 'script', text: 'x' },
				null,
			],
		});
		expect(blocks).toEqual([
			{ type: 'paragraph', text: 'Hej', items: undefined },
			{ type: 'checklist', text: undefined, items: ['a', 'b'] },
		]);
		expect(parseLessonBlocks(null)).toEqual([]);
		expect(parseLessonBlocks({ blocks: 'nope' })).toEqual([]);
	});
});

describe('demo front page', () => {
	const demoHome = readFileSync(new URL('../src/components/marketing/PrivateHome.astro', import.meta.url), 'utf8');
	const publicHome = readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8');

	it('links to the free course inside the private demo only', () => {
		expect(demoHome).toContain('href={`/demo-site${freeCoursePath()}`}');
		expect(demoHome).not.toMatch(/ai-for-ledere|ai-i-arbejdet|pris|venteliste/i);
		expect(publicHome).not.toContain('/kurser');
		expect(demoHome).toContain('Claude-kursus');
		expect(demoHome).toContain('Kommer snart');
		expect(publicHome).not.toContain('Claude-kursus');
	});
});

describe('author copy', () => {
	const sources = [
		'../src/pages/om-mig.astro',
		'../src/components/marketing/HomeAuthor.astro',
		'../src/lib/navigation/site-nav.ts',
		'../src/components/marketing/MobileDock.astro',
	].map((path) => readFileSync(new URL(path, import.meta.url), 'utf8'));

	it('does not describe a current employer or job title', () => {
		for (const source of sources) {
			expect(source).not.toMatch(/tekniq|medlemsvirksomhed|ambassad|chef for|forretningsudvikling|til daglig|i dag leder|business development/i);
		}
	});
});

describe('notice period', () => {
	it('closes the sections aimed at businesses, leaders or professional use', async () => {
		const { isNoticePeriodClosed } = await import('../src/lib/demo-site/notice-period');
		for (const path of ['/use-cases', '/events', '/mentor', '/arbejdskompas', '/virksomheder', '/en', '/en/learn', '/api/ai/mentor']) {
			expect(isNoticePeriodClosed(path)).toBe(true);
		}
		for (const path of ['/laer', '/podcast', '/ugebrief', '/tools', '/kurser/ai-i-praksis-dit-foerste-kursus', '/demo-site', '/entre']) {
			expect(isNoticePeriodClosed(path)).toBe(false);
		}
		const middleware = readFileSync(new URL('../src/middleware.ts', import.meta.url), 'utf8');
		expect(middleware).toContain('if (isNoticePeriodClosed(pathname))');
	});

	it('keeps the demo homepage copy about everyday use, not work', () => {
		for (const path of [
			'../src/components/marketing/HeroLearningPreview.astro',
			'../src/components/marketing/LearningModel.astro',
			'../src/pages/demo-site/index.astro',
			'../src/components/marketing/PrivateHome.astro',
			'../src/pages/privat.astro',
			'../src/pages/om-mig.astro',
			'../src/components/marketing/HomeAuthor.astro',
		]) {
			const source = readFileSync(new URL(path, import.meta.url), 'utf8');
			expect(source).not.toMatch(/dit arbejde|arbejdet videre|daglige arbejde|kolleg|virksomhed|ledere|forretning|mødereferat|\/mentor|\/use-cases/i);
		}
	});
});

describe('everyday guides', () => {
	const migration = readFileSync(new URL('../supabase/migrations/20261222120000_everyday_guides.sql', import.meta.url), 'utf8');

	it('are private-only and never about work', () => {
		expect(migration.match(/array\['private'\]/g)).toHaveLength(3);
		expect(migration).not.toMatch(/virksomhed|kolleg|medarbejder|kunde|ledere|på jobbet|arbejdsplads|arbejdsopgave/i);
	});

	it('keep the safety advice on allergies, injuries and children’s data', () => {
		expect(migration).toContain('Læs varedeklarationen hver gang');
		expect(migration).toContain('AI er ikke læge eller fysioterapeut');
		expect(migration).toContain('Skriv ikke børnenes fulde navne');
	});
});
