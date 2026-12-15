export interface Review {
	author: string;
	/** e.g. 'General contractor' or 'Homeowner, Rio Rancho' */
	role: { en: string; es: string };
	quote: string;
}

/** Real reviews only, with the person's permission. The section is hidden while this is empty. */
export const reviews: Review[] = [];
