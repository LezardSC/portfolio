import { expect, it } from 'vitest';
import { photoSrcset, type PhotoFile } from './photo';

const photo: PhotoFile = {
	name: 'portrait',
	widths: [280, 560],
	ratio: { w: 5, h: 6 },
	alt: { en: 'a', fr: 'a' }
};

it('lists every width of one format', () => {
	expect(photoSrcset('/x', photo, 'avif')).toBe(
		'/x/portrait-280.avif 280w, /x/portrait-560.avif 560w'
	);
});
