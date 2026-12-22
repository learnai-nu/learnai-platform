import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { contentFormSchema } from '../src/lib/admin/contracts';
import { audienceFromUrl, visibleAudiences, withAudience, WORK_AUDIENCE_ENABLED } from '../src/lib/content/audience';
import { isNoticePeriodClosed } from '../src/lib/demo-site/notice-period';
import { navigationForLocale } from '../src/lib/navigation/site-nav';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
const url = (path: string) => new URL(path, 'https://learnai.nu');
const migration = read('../supabase/migrations/20261222090000_split_content_by_audience.sql');

describe('work entrance during the notice period', () => {
	it('is closed, whatever the visitor asks for', () => {
		expect(WORK_AUDIENCE_ENABLED).toBe(false);
		expect(visibleAudiences).toEqual(['private']);
		expect(isNoticePeriodClosed('/arbejde')).toBe(true);
		expect(isNoticePeriodClosed('/privat')).toBe(false);
		for (const path of ['/arbejde', '/laer?til=arbejde', '/use-cases', '/demo-site/arbejde']) {
			expect(audienceFromUrl(url(path))).toBe('private');
		}
	});

	it('is guarded by the page itself and hidden from the demo home', () => {
		expect(read('../src/pages/arbejde.astro')).toContain("if (!WORK_AUDIENCE_ENABLED) return Astro.redirect('/', 302);");
		expect(read('../src/pages/demo-site/index.astro')).toContain('{WORK_AUDIENCE_ENABLED && <EntranceChooser />}');
	});
});

describe('two entrances once Work is open', () => {
	it('resolves the entrance from the route or the parameter', () => {
		expect(audienceFromUrl(url('/arbejde'), true)).toBe('work');
		expect(audienceFromUrl(url('/demo-site/use-cases'), true)).toBe('work');
		expect(audienceFromUrl(url('/laer?type=prompt&til=arbejde'), true)).toBe('work');
		expect(audienceFromUrl(url('/privat'), true)).toBe('private');
		expect(audienceFromUrl(url('/laer?type=prompt'), true)).toBe('private');
		expect(isNoticePeriodClosed('/arbejde', true)).toBe(false);
	});

	it('keeps the visitor in the work entrance on shared pages', () => {
		expect(withAudience('/laer?type=prompt', 'work')).toBe('/laer?type=prompt&til=arbejde');
		expect(withAudience('/tools', 'work')).toBe('/tools?til=arbejde');
		expect(withAudience('/use-cases', 'work')).toBe('/use-cases');
		expect(withAudience('/tools', 'private')).toBe('/tools');
		const links = navigationForLocale('da', 'work').menuGroups.flatMap((group) => group.items.map((item) => item.href));
		expect(links).toContain('/use-cases');
		expect(links).toContain('/tools?til=arbejde');
	});
});

describe('audience in the database and admin', () => {
	it('fails closed: new rows are Work and Work is off', () => {
		expect(migration).toContain("default array[''work'']::text[]");
		expect(migration).toContain('work_enabled boolean not null default false');
		expect(migration.match(/private\.audience_visible\(audience\)/g)).toHaveLength(6);
		expect(migration).toContain('and private.audience_visible(c.audience)');
	});

	it('requires editors to choose an audience', () => {
		const item = { title: 'Ny guide', slug: 'ny-guide', type: 'guide', status: 'draft', bodyText: '' };
		expect(contentFormSchema.safeParse(item).success).toBe(false);
		expect(contentFormSchema.safeParse({ ...item, audience: [] }).success).toBe(false);
		expect(contentFormSchema.safeParse({ ...item, audience: ['alle'] }).success).toBe(false);
		expect(contentFormSchema.safeParse({ ...item, audience: ['private', 'work'] }).success).toBe(true);
	});
});
