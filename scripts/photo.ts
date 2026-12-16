/**
 * Exports a source photo as AVIF, WebP and JPEG at several widths (<out>/<name>-<w>.<ext>), without
 * its metadata. Usage:
 *   npm run photo -- <source image> [--name photo] [--ratio 4:5] [--widths 240,480,720] [--out static]
 * It never upscales: sizes wider than the source crop are skipped, with a warning.
 */
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import sharp from 'sharp';
import { planPhoto } from './photo-plan.ts';

const { values, positionals } = parseArgs({
	allowPositionals: true,
	options: {
		name: { type: 'string' },
		ratio: { type: 'string', default: '4:5' },
		widths: { type: 'string', default: '240,480,720' },
		out: { type: 'string', default: 'static' }
	}
});
const [source] = positionals;
const { name, out } = values;
const [w, h] = values.ratio.split(':').map(Number);
const widths = values.widths.split(',').map(Number);
if (!source || ![w, h, ...widths].every((n) => n > 0)) {
	console.error(
		'Usage: npm run photo -- <source image> [--name photo] [--ratio 4:5] [--widths 240,480,720] [--out static]'
	);
	process.exit(1);
}

const { width = 0, height = 0 } = await sharp(source).rotate().metadata();
const plan = planPhoto(width, height, { name, ratio: { w, h }, widths });
mkdirSync(out, { recursive: true });
for (const o of plan.outputs) {
	// Rotate first (EXIF), then crop in the rotated frame, then resize.
	const upright = await sharp(source).rotate().toBuffer();
	const img = sharp(upright).extract(plan.crop).resize(o.width, o.height);
	const file = join(out, o.file);
	if (o.format === 'avif') await img.avif({ quality: 60, effort: 6 }).toFile(file);
	else if (o.format === 'webp') await img.webp({ quality: 80 }).toFile(file);
	else await img.jpeg({ quality: 82, mozjpeg: true }).toFile(file);
	console.log(`${file} ${o.width}×${o.height}`);
}
if (!plan.reachesRetina) {
	console.warn(
		`Source is ${width}×${height}: skipped ${plan.skipped.join(', ')}px. Use a source whose ${w}:${h} crop is at least ${Math.max(...widths)}px wide.`
	);
}
