import { z } from 'zod';
import { audiences } from '../content/audience';

const optionalUuid = z.union([z.uuid(), z.literal('')]).optional();
const slugSchema = z.string().trim().min(2).max(160).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const optionalText = (max: number) => z.string().trim().max(max).optional().default('');
const integerField = (minimum: number, maximum: number) =>
	z.coerce.number().int().min(minimum).max(maximum);

/** Missing audience is an error, never a silent default: it decides who can see the row. */
const audienceField = z.array(z.enum(audiences)).min(1);

export const contentFormSchema = z.object({
	id: optionalUuid,
	audience: audienceField,
	title: z.string().trim().min(2).max(200),
	slug: slugSchema,
	type: z.enum(['article', 'guide', 'news', 'prompt', 'tool']),
	status: z.enum(['draft', 'review', 'published', 'archived']),
	excerpt: optionalText(600),
	bodyText: z.string().max(100_000),
	seoTitle: optionalText(200),
	seoDescription: optionalText(500),
});

export const courseFormSchema = z.object({
	id: optionalUuid,
	audience: audienceField,
	title: z.string().trim().min(2).max(200),
	slug: slugSchema,
	status: z.enum(['draft', 'review', 'published', 'archived']),
	level: z.enum(['beginner', 'intermediate', 'advanced']),
	description: optionalText(2_000),
	estimatedMinutes: z.union([integerField(1, 100_000), z.literal('')]),
	priceDkk: z.coerce.number().min(0).max(1_000_000),
	introPriceDkk: z.union([z.literal(''), z.coerce.number().positive().max(1_000_000)]),
	introSeatLimit: z.union([z.literal(''), integerField(1, 1_000_000)]),
	isFeatured: z.enum(['true', 'false']).default('false'),
}).superRefine((course, context) => {
	const hasIntroPrice = course.introPriceDkk !== '';
	const hasSeatLimit = course.introSeatLimit !== '';
	if (hasIntroPrice !== hasSeatLimit) {
		context.addIssue({ code: 'custom', message: 'Intropris og antal pladser skal udfyldes sammen.' });
	}
	if (hasIntroPrice && Number(course.introPriceDkk) >= course.priceDkk) {
		context.addIssue({ code: 'custom', message: 'Introprisen skal være lavere end normalprisen.' });
	}
});

export const moduleFormSchema = z.object({
	id: optionalUuid,
	courseId: z.uuid(),
	title: z.string().trim().min(2).max(200),
	description: optionalText(2_000),
	sortOrder: integerField(0, 10_000),
});

export const lessonFormSchema = z.object({
	id: optionalUuid,
	courseId: z.uuid(),
	moduleId: z.uuid(),
	title: z.string().trim().min(2).max(200),
	slug: slugSchema,
	description: optionalText(2_000),
	bodyText: z.string().max(100_000),
	estimatedMinutes: z.union([integerField(1, 100_000), z.literal('')]),
	sortOrder: integerField(0, 10_000),
	isPreview: z.enum(['true', 'false']).default('false'),
});

export const quizFormSchema = z.object({
	id: optionalUuid,
	lessonId: z.uuid(),
	title: z.string().trim().min(2).max(200),
	description: optionalText(2_000),
	passingScore: integerField(0, 100),
	maxAttempts: z.union([integerField(1, 1_000), z.literal('')]),
});

export const quizOptionInputSchema = z.object({
	id: optionalUuid,
	text: z.string().trim().min(1).max(500),
	isCorrect: z.boolean(),
});

export const quizQuestionFormSchema = z.object({
	id: optionalUuid,
	quizId: z.uuid(),
	type: z.enum(['single_choice', 'multiple_choice', 'true_false', 'free_text']),
	question: z.string().trim().min(2).max(2_000),
	explanation: optionalText(5_000),
	points: integerField(1, 1_000),
	sortOrder: integerField(0, 10_000),
	options: z.array(quizOptionInputSchema).max(6),
});

/** Katalogfelter, der redigeres som én værdi pr. linje i et tekstfelt. */
const lineList = (max: number) =>
	z
		.string()
		.max(max)
		.default('')
		.transform((value) =>
			value
				.split('\n')
				.map((line) => line.trim())
				.filter((line) => line.length > 0),
		);

/** Kun http(s). Værdien ender i href/src på de offentlige sider. */
const webUrl = z.url().max(500).refine((value) => /^https?:\/\//i.test(value), {
	message: 'URL skal starte med http:// eller https://',
});
const optionalUrl = z.union([webUrl, z.literal('')]).optional().default('');
const publishFlag = z.enum(['true', 'false']).default('false');
const catalogSortOrder = integerField(0, 10_000);
const catalogLocale = z.enum(['da', 'en']).default('da');

export const toolFormSchema = z.object({
	id: optionalUuid,
	audience: audienceField,
	locale: catalogLocale,
	slug: slugSchema,
	name: z.string().trim().min(2).max(200),
	tagline: optionalText(300),
	description: optionalText(4_000),
	iconUrl: optionalUrl,
	categories: z.array(z.enum(['text', 'coding', 'images', 'video', 'audio', 'research', 'automation', 'other'])).default([]),
	badges: z.array(z.enum(['recommended', 'tried_tested', 'new', 'popular'])).default([]),
	keyFeatures: lineList(4_000),
	pricingDisplay: optionalText(200),
	externalUrl: optionalUrl,
	featured: publishFlag,
	published: publishFlag,
	sortOrder: catalogSortOrder,
});

export const useCaseFormSchema = z.object({
	id: optionalUuid,
	audience: audienceField,
	locale: catalogLocale,
	slug: slugSchema,
	title: z.string().trim().min(2).max(200),
	reference: optionalText(50),
	department: z.enum(['hr', 'it', 'marketing', 'operations']),
	complexity: z.enum(['low', 'medium', 'high']),
	strategicValue: z.enum(['efficiency', 'quality', 'growth']),
	problemStatement: z.string().trim().min(2).max(4_000),
	solution: z.string().trim().min(2).max(4_000),
	businessBenefits: lineList(4_000),
	recommendedTools: lineList(1_000),
	featured: publishFlag,
	published: publishFlag,
	sortOrder: catalogSortOrder,
});

export const resourceFormSchema = z.object({
	id: optionalUuid,
	audience: audienceField,
	locale: catalogLocale,
	slug: slugSchema,
	title: z.string().trim().min(2).max(200),
	type: z.enum(['podcast', 'youtube', 'bog', 'kursus', 'nyhedsbrev', 'rapport']),
	url: webUrl,
	description: optionalText(4_000),
	rating: z.union([z.coerce.number().min(0).max(5), z.literal('')]).optional().default(''),
	topics: lineList(1_000),
	contentLanguage: catalogLocale,
	published: publishFlag,
	sortOrder: catalogSortOrder,
});

export const eventFormSchema = z.object({
	id: optionalUuid,
	audience: audienceField,
	locale: catalogLocale,
	slug: slugSchema,
	title: z.string().trim().min(2).max(200),
	description: optionalText(4_000),
	eventDate: z.iso.date(),
	timeStart: optionalText(20),
	timeEnd: optionalText(20),
	locationType: z.enum(['fysisk', 'online', 'hybrid']),
	locationName: optionalText(200),
	registrationUrl: optionalUrl,
	organizer: optionalText(200),
	price: optionalText(100),
	published: publishFlag,
	sortOrder: catalogSortOrder,
});

const adminQuizOptionSchema = z.object({
	id: z.uuid(),
	option_text: z.string(),
	sort_order: z.number().int(),
	is_correct: z.boolean(),
});

const adminQuizQuestionSchema = z.object({
	id: z.uuid(),
	type: z.enum(['single_choice', 'multiple_choice', 'true_false', 'free_text']),
	question: z.string(),
	explanation: z.string().nullable(),
	points: z.number().int(),
	sort_order: z.number().int(),
	options: z.array(adminQuizOptionSchema),
});

export const adminQuizSchema = z.object({
	id: z.uuid(),
	lesson_id: z.uuid(),
	title: z.string(),
	description: z.string().nullable(),
	passing_score: z.number().int(),
	max_attempts: z.number().int().nullable(),
	questions: z.array(adminQuizQuestionSchema),
});

export type AdminQuiz = z.infer<typeof adminQuizSchema>;
