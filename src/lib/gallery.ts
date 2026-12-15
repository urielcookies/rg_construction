import { getImage } from 'astro:assets';
import type { GalleryItem } from '../components/islands/ProjectGallery';
import type { Project } from '../content/projects';

/** Resizes each photo at build time and hands the gallery island plain URLs (React can't use Astro's <Image />). */
export const toGalleryItems = (projects: Project[]): Promise<GalleryItem[]> =>
	Promise.all(
		projects.map(async (project) => {
			// SVGs (the dev samples) can't be converted to WebP, so they stay as they are
			const format = project.image.format === 'svg' ? 'svg' : 'webp';
			const [thumb, full] = await Promise.all([
				getImage({ src: project.image, width: 720, widths: [360, 720], format }),
				getImage({ src: project.image, width: 1600, format }),
			]);
			return {
				id: project.id,
				service: project.service,
				city: project.city,
				caption: project.caption,
				thumb: {
					src: thumb.src,
					srcSet: thumb.srcSet.attribute,
					width: Number(thumb.attributes.width ?? project.image.width),
					height: Number(thumb.attributes.height ?? project.image.height),
				},
				full: {
					src: full.src,
					width: Number(full.attributes.width ?? project.image.width),
					height: Number(full.attributes.height ?? project.image.height),
				},
			};
		}),
	);
