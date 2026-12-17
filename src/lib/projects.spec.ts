import { describe, expect, it } from 'vitest';
import {
	countFor,
	filterProjects,
	LARGE_COUNT,
	mediaFiles,
	mediaIssues,
	NO_FILTERS,
	primaryLink,
	projectMeta,
	shouldPlayVideo,
	sortProjects,
	splitProjects,
	titleParts,
	visibleProjects,
	type Project
} from './projects';

function make(p: Partial<Project> & Pick<Project, 'id'>): Project {
	return {
		title: p.id,
		description: { en: 'en', fr: 'fr' },
		summary: { en: 'en.', fr: 'fr.' },
		date: '2024-01',
		context: 'school',
		domains: ['web'],
		tech: ['TS'],
		links: {},
		...p
	};
}

const list: Project[] = [
	make({ id: 'a', context: 'school', domains: ['low-level'], date: '2022-11' }),
	make({
		id: 'b',
		context: 'hackathon',
		domains: ['web', 'blockchain'],
		date: '2024-04'
	}),
	make({ id: 'c', context: 'personal', domains: ['ai'], date: '2026-05' }),
	make({ id: 'd', context: 'school', domains: ['blockchain'], date: '2024-12' }),
	make({ id: 'e', context: 'professional', domains: ['ai'], date: '2025-07' })
];
const ids = (ps: Project[]) => ps.map((p) => p.id);

describe('filterProjects', () => {
	it('returns everything with no filters', () => {
		expect(ids(filterProjects(list, NO_FILTERS))).toEqual(['a', 'b', 'c', 'd', 'e']);
	});
	it('filters by context', () => {
		expect(ids(filterProjects(list, { context: 'school', domain: 'all' }))).toEqual(['a', 'd']);
	});
	it("filters by domain, matching any of a project's domains", () => {
		expect(ids(filterProjects(list, { context: 'all', domain: 'blockchain' }))).toEqual(['b', 'd']);
	});
	it('combines both groups with AND', () => {
		expect(ids(filterProjects(list, { context: 'school', domain: 'blockchain' }))).toEqual(['d']);
	});
	it('can return nothing', () => {
		expect(filterProjects(list, { context: 'professional', domain: 'games' })).toEqual([]);
	});
});

describe('countFor', () => {
	it('counts a context chip against the current domain', () => {
		const f = { context: 'all', domain: 'ai' } as const;
		expect(countFor(list, f, 'context', 'personal')).toBe(1);
		expect(countFor(list, f, 'context', 'school')).toBe(0);
		expect(countFor(list, f, 'context', 'all')).toBe(2);
	});
	it('counts a domain chip against the current context, ignoring the current domain', () => {
		const f = { context: 'school', domain: 'low-level' } as const;
		expect(countFor(list, f, 'domain', 'blockchain')).toBe(1);
		expect(countFor(list, f, 'domain', 'all')).toBe(2);
	});
});

describe('sortProjects', () => {
	it('newest: date descending', () => {
		expect(ids(sortProjects(list, 'newest'))).toEqual(['c', 'e', 'd', 'b', 'a']);
	});
	it('priority: the PRIORITY ids first, in order, then the rest newest first', () => {
		expect(ids(sortProjects(list, 'priority', ['c', 'b']))).toEqual(['c', 'b', 'e', 'd', 'a']);
	});
	it('priority: ignores ids that are not in the list', () => {
		expect(ids(sortProjects(list, 'priority', ['zzz', 'b']))).toEqual(['b', 'c', 'e', 'd', 'a']);
	});
	it('priority with no list is newest first', () => {
		expect(ids(sortProjects(list, 'priority'))).toEqual(ids(sortProjects(list, 'newest')));
	});
	it('breaks date ties deterministically by id', () => {
		const tied = [
			make({ id: 'z', date: '2024-01' }),
			make({ id: 'y', date: '2024-01' }),
			make({ id: 'x', date: '2023-01' })
		];
		expect(ids(sortProjects(tied, 'priority', []))).toEqual(['y', 'z', 'x']);
		expect(ids(sortProjects(tied, 'newest'))).toEqual(['y', 'z', 'x']);
	});
	it('does not mutate its input', () => {
		const copy = [...list];
		sortProjects(list, 'newest');
		expect(list).toEqual(copy);
	});
});

describe('visibleProjects', () => {
	it('drops hidden projects and keeps the order', () => {
		const withHidden = [list[0], make({ id: 'h', hidden: true }), list[1]];
		expect(ids(visibleProjects(withHidden))).toEqual(['a', 'b']);
	});
});

describe('primaryLink', () => {
	it('prefers the repo', () => {
		expect(primaryLink(make({ id: 'r', links: { repo: 'https://r', demo: 'https://d' } }))).toBe(
			'https://r'
		);
	});
	it('falls back to the demo', () => {
		expect(primaryLink(make({ id: 'd', links: { demo: 'https://d' } }))).toBe('https://d');
	});
	it('is undefined for a private project', () => {
		expect(primaryLink(make({ id: 'p', links: {} }))).toBeUndefined();
	});
});

describe('shouldPlayVideo', () => {
	const on = { desktop: true, reducedMotion: false, inView: true };
	it('plays on desktop, in view, without reduced motion', () => {
		expect(shouldPlayVideo(on)).toBe(true);
	});
	it('never plays on a phone-width screen', () => {
		expect(shouldPlayVideo({ ...on, desktop: false })).toBe(false);
	});
	it('never plays under prefers-reduced-motion', () => {
		expect(shouldPlayVideo({ ...on, reducedMotion: true })).toBe(false);
	});
	it('does not play off-screen', () => {
		expect(shouldPlayVideo({ ...on, inView: false })).toBe(false);
	});
});

describe('mediaIssues', () => {
	const all = () => true;
	it('accepts an existing image and a video with an image poster', () => {
		expect(mediaIssues({ kind: 'image', src: 'projects/a.webp' }, all)).toEqual([]);
		expect(
			mediaIssues({ kind: 'video', src: 'projects/a.mp4', poster: 'projects/a.jpg' }, all)
		).toEqual([]);
	});
	it('rejects image formats it does not know, GIFs included', () => {
		expect(mediaIssues({ kind: 'image', src: 'projects/a.gif' }, all)).toHaveLength(1);
	});
	it('rejects a video that is not MP4 and a poster that is not an image', () => {
		const issues = mediaIssues(
			{ kind: 'video', src: 'projects/a.webm', poster: 'projects/a.mp4' },
			all
		);
		expect(issues).toHaveLength(2);
	});
	it('rejects an empty poster', () => {
		expect(
			mediaIssues({ kind: 'video', src: 'projects/a.mp4', poster: '' }, all).length
		).toBeGreaterThan(0);
	});
	it('rejects absolute paths and names missing files', () => {
		const exists = (src: string) => src !== 'projects/missing.jpg';
		expect(mediaIssues({ kind: 'image', src: '/projects/a.jpg' }, exists)[0]).toContain('relative');
		expect(
			mediaIssues(
				{ kind: 'video', src: 'projects/a.mp4', poster: 'projects/missing.jpg' },
				exists
			)[0]
		).toContain('projects/missing.jpg');
	});
	it('checks the phone image like the others', () => {
		const exists = (src: string) => src !== 'projects/missing.jpg';
		expect(
			mediaIssues({ kind: 'image', src: 'projects/a.jpg', phone: 'projects/p.webp' }, exists)
		).toEqual([]);
		expect(
			mediaIssues({ kind: 'image', src: 'projects/a.jpg', phone: 'projects/p.gif' }, exists)
		).toEqual(['"projects/p.gif": phone image is not a .jpg, .jpeg, .png or .webp image']);
		expect(
			mediaIssues(
				{
					kind: 'video',
					src: 'projects/v.mp4',
					poster: 'projects/a.jpg',
					phone: 'projects/missing.jpg'
				},
				exists
			)
		).toEqual(['"projects/missing.jpg": missing from static/']);
	});
});

describe('mediaFiles', () => {
	it('lists the phone image after the others', () => {
		expect(mediaFiles({ kind: 'video', src: 'v.mp4', poster: 'p.jpg', phone: 'm.jpg' })).toEqual([
			'v.mp4',
			'p.jpg',
			'm.jpg'
		]);
		expect(mediaFiles({ kind: 'image', src: 'a.jpg' })).toEqual(['a.jpg']);
	});
});

describe('splitProjects', () => {
	const n = (len: number) => Array.from({ length: len }, (_, i) => make({ id: `p${i}` }));
	const ids = (len: number, large = 6) => {
		const s = splitProjects(n(len), large);
		return { large: s.large.map((p) => p.id), others: s.others.map((p) => p.id) };
	};

	it('is empty for no project', () => {
		expect(ids(0)).toEqual({ large: [], others: [] });
	});
	it('gives big cards to everything when there are 6 or fewer', () => {
		expect(ids(3)).toEqual({ large: ['p0', 'p1', 'p2'], others: [] });
		expect(ids(6)).toEqual({ large: ['p0', 'p1', 'p2', 'p3', 'p4', 'p5'], others: [] });
	});
	it('puts everything past the first 6 in the other projects, in order', () => {
		expect(ids(9)).toEqual({
			large: ['p0', 'p1', 'p2', 'p3', 'p4', 'p5'],
			others: ['p6', 'p7', 'p8']
		});
	});
	it('defaults to LARGE_COUNT big cards', () => {
		expect(splitProjects(n(LARGE_COUNT + 2)).large).toHaveLength(LARGE_COUNT);
	});
});

describe('projectMeta', () => {
	it('describes a project as domain, year, context', () => {
		expect(
			projectMeta(make({ id: 'p', date: '2026-05' }), {
				domain: 'Bas niveau',
				context: 'Personnel'
			})
		).toBe('Bas niveau, 2026, personnel');
	});
	it('names the company instead of the context', () => {
		expect(
			projectMeta(make({ id: 'p', date: '2025-07', company: 'Sogeti (Capgemini)' }), {
				domain: 'IA',
				context: 'Professionnel'
			})
		).toBe('IA, 2025, Sogeti (Capgemini)');
	});
});

describe('titleParts', () => {
	it('splits after each underscore, where a long title may wrap', () => {
		expect(titleParts('ft_linear_regression')).toEqual(['ft_', 'linear_', 'regression']);
		expect(titleParts('Cross-Emu')).toEqual(['Cross-Emu']);
	});
});
