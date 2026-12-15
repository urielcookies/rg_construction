import type { ImageMetadata } from 'astro';

/**
 * Real photos only. Import from src/assets/ and set these when ready.
 * While a value is `null` the page shows a yellow placeholder describing the photo that belongs there.
 */
export const heroPhoto: ImageMetadata | null = null;
export const ownerPhoto: ImageMetadata | null = null;

/** "Who we work with" cards */
export const audiencePhotos: Record<'contractors' | 'businesses' | 'homeowners', ImageMetadata | null> = {
	contractors: null,
	businesses: null,
	homeowners: null,
};

/** 3-step process: inspection, written estimate, the work */
export const processPhotos: [ImageMetadata | null, ImageMetadata | null, ImageMetadata | null] = [null, null, null];
