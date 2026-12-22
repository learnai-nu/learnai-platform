import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { navigationForLocale } from '../src/lib/navigation/site-nav';

const homepage = readFileSync(new URL('../src/pages/demo-site/index.astro', import.meta.url), 'utf8');
const privateHome = readFileSync(new URL('../src/components/marketing/PrivateHome.astro', import.meta.url), 'utf8');
const layout = readFileSync(new URL('../src/layouts/BlueOrbitLayout.astro', import.meta.url), 'utf8');
const siteLayout = readFileSync(new URL('../src/layouts/SiteLayout.astro', import.meta.url), 'utf8');
const jsonLd = readFileSync(new URL('../src/components/seo/JsonLd.astro', import.meta.url), 'utf8');
const header = readFileSync(
	new URL('../src/components/marketing/BlueOrbitHeader.astro', import.meta.url),
	'utf8',
);
const hero = readFileSync(
	new URL('../src/components/marketing/HeroLearningPreview.astro', import.meta.url),
	'utf8',
);
const learningModel = readFileSync(
	new URL('../src/components/marketing/LearningModel.astro', import.meta.url),
	'utf8',
);
const tokens = readFileSync(
	new URL('../src/styles/blue-orbit-tokens.css', import.meta.url),
	'utf8',
);
const styles = readFileSync(new URL('../src/styles/blue-orbit.css', import.meta.url), 'utf8');
const siteNav = readFileSync(new URL('../src/lib/navigation/site-nav.ts', import.meta.url), 'utf8');

describe('LearnAI private demo homepage', () => {
	it('uses the isolated component layout and core marketing components', () => {
		expect(homepage).toContain('<BlueOrbitLayout');
		expect(homepage).toContain('<PrivateHome />');
		expect(privateHome).toContain('<HeroLearningPreview />');
		expect(privateHome).toContain('<LearningModel />');
		expect(homepage).not.toContain('FeaturedCourses');
	});

	it('keeps the public navigation connected to real platform routes', () => {
		// The routes live in one module that header, dock and drawer all read.
		expect(siteNav).toContain("href: '/laer?type=news'");
		// Only the free course may be linked; nothing aimed at professional use.
		expect(siteNav).toContain("href: '/kurser/ai-i-praksis-dit-foerste-kursus'");
		const privateLinks = JSON.stringify([navigationForLocale('da'), navigationForLocale('en')]);
		expect(privateLinks).not.toMatch(/ai-for-ledere|ai-i-arbejdet|\/mentor|\/use-cases|\/events|arbejde/);
		expect(siteNav).toContain("href: '/laer?type=prompt'");
		expect(siteNav).toContain("label: 'Find en prompt'");
		expect(header).toContain("import {");
		expect(header).toContain("from '../../lib/navigation/site-nav'");
		expect(header).toContain('href="/login"');
		expect(header).toContain("Astro.url.searchParams.get('type')");
	});

	it('preserves keyboard access while removing the premature theme control', () => {
		expect(header).toContain("event.key === 'Escape'");
		expect(header).toContain("data-open-label={isEnglish ? 'Open menu' : 'Åbn menu'}");
		expect(header).toContain("data-close-label={isEnglish ? 'Close menu' : 'Luk menu'}");
		expect(header).not.toContain('orbit-theme-button');
		expect(siteLayout).toContain('class="orbit-skip-link"');
	});

	it('uses Blue Orbit as the shared shell for every public SiteLayout page', () => {
		expect(layout).toContain("import SiteLayout from './SiteLayout.astro'");
		expect(siteLayout).toContain("import BlueOrbitHeader from '../components/marketing/BlueOrbitHeader.astro'");
		expect(siteLayout).toContain("import BlueOrbitFooter from '../components/marketing/BlueOrbitFooter.astro'");
		expect(siteLayout).toContain('body class="blue-orbit"');
		expect(siteLayout).not.toContain('class="site-header"');
		expect(siteLayout).toContain('property="og:title"');
		expect(siteLayout).toContain('<JsonLd data={structuredData} />');
		expect(jsonLd).toContain('type="application/ld+json"');
		expect(styles).toContain('Shared Blue Orbit treatment for the platform pages using SiteLayout.');
		expect(styles).toContain('.blue-orbit .article-body pre code');
		expect(styles).toContain('white-space: pre-wrap');
	});

	it('moves visitors from a clear promise to three real actions', () => {
		expect(hero).toContain('Gratis og på dansk');
		expect(hero).not.toContain('/kurser');
		expect(hero).toContain('Få AI til at fungere');
		expect(hero).toContain('orbit-principle');
		expect(hero).not.toContain('signal-console');
		expect(hero.match(/<a href=/g)).toHaveLength(3);
	});

	it('makes the hero task field a working search form, not a picture of one', () => {
		expect(hero).toContain('<form class="task-card" action="/search" method="get" role="search"');
		expect(hero).toContain('name="q"');
		expect(hero).toContain('<label class="sr-only" for="task-query">');
		expect(hero).toContain('type="submit"');
		expect(hero).not.toContain('workbook-input');
		expect(hero).not.toContain('&gt;');
	});

	it('uses three need-based paths', () => {
		expect(learningModel.match(/<a class="orbit-need-card/g)).toHaveLength(3);
		expect(learningModel).toContain('>Lær<');
		expect(learningModel).toContain('>Løs<');
		expect(learningModel).toContain('>Følg med<');
		expect(learningModel).not.toContain('&gt;');
	});

	it('defines semantic color tokens and responsive overflow protection', () => {
		expect(tokens).toContain('--orbit-primary: #315ef5');
		expect(tokens).toContain('--orbit-decision: #f3d45b');
		expect(styles).toContain('LearnAI editorial homepage');
		expect(styles).toContain(':where(.blue-orbit) a { color: inherit;');
		expect(styles).toContain('.orbit-button-filled { background: var(--orbit-primary); color: var(--orbit-on-primary);');
		expect(styles).not.toContain('.blue-orbit a { color: inherit;');
		expect(styles).toContain('overflow-x: clip');
		expect(styles).toContain('@media (prefers-reduced-motion: reduce)');
	});
});
