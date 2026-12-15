import type { ImageMetadata } from 'astro';
import placeholderPhoto from '../assets/placeholders/project.svg';
import type { ServiceId } from './services';

export interface Project {
	id: string;
	image: ImageMetadata;
	service: ServiceId;
	city: string | null;
	caption: { en: string; es: string };
}

/**
 * Real job photos only. To add one: put the photo in src/assets/projects/, import it here and add an entry.
 * Newest first. The home page shows the first six.
 */
export const projects: Project[] = [];

// Clearly-labeled placeholder tiles until real photos are added (shown in production too, for review)
const placeholderProjects: Project[] = (
	[
		['stucco-repair', 'Rio Rancho'],
		['eifs', 'Albuquerque'],
		['masonry', 'Rio Rancho'],
		['concrete', 'Albuquerque'],
		['stone-tile', 'Rio Rancho'],
		['parapets', 'Albuquerque'],
		['new-stucco', 'Albuquerque'],
	] as const
).map(([service, city], index) => ({
	id: `sample-${index}`,
	image: placeholderPhoto,
	service,
	city,
	caption: { en: `Placeholder photo ${index + 1}`, es: `Foto pendiente ${index + 1}` },
}));

export const galleryProjects: Project[] = projects.length > 0 ? projects : placeholderProjects;
