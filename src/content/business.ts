/**
 * One source of truth for business facts. Anything set to `null` is unconfirmed:
 * it's hidden on the site (and listed in the dev-only banner) until a real value is filled in.
 */
export interface Business {
	name: string;
	legalName: string | null;
	owner: string;
	/** Digits only, e.g. '5055551234' */
	phone: string | null;
	email: string | null;
	licenseNumber: string | null;
	/** NM license classification, e.g. 'GB-98' (general building) */
	licenseClass: string | null;
	/** Owner’s years in the trade, shown as "30+" */
	yearsExperience: number | null;
	hours: { en: string; es: string } | null;
	city: string;
	region: string;
	serviceAreas: string[];
}

export const business: Business = {
	name: 'RG Construction',
	legalName: 'Rosario Garcia',
	owner: 'Rosario Garcia',
	phone: '5054592409',
	// TODO: real email (shows a placeholder until set)
	email: null,
	// TODO: NM license number
	licenseNumber: null,
	licenseClass: 'GB-98',
	yearsExperience: 30,
	// TODO: real hours (shows a placeholder until set)
	hours: null,
	city: 'Rio Rancho',
	region: 'NM',
	// TODO: confirm full service-area list
	serviceAreas: ['Rio Rancho', 'Albuquerque'],
};

export const tagline = {
	en: 'Stucco • EIFS • Masonry • Plaster • Concrete • Stone & Tile',
	es: 'Estuco • EIFS • Mampostería • Yeso • Concreto • Piedra y azulejo',
};

/**
 * e.g. "NM License #123456 · GB-98"; null until there's something confirmed to show.
 * `numberPending` means the class is known but the number isn't, so the page shows a placeholder for it.
 */
export const licenseLabel = (): { en: string; es: string; numberPending: boolean } | null => {
	const { licenseNumber, licenseClass } = business;
	if (licenseNumber && licenseClass) {
		return { en: `NM License #${licenseNumber} · ${licenseClass}`, es: `Licencia NM #${licenseNumber} · ${licenseClass}`, numberPending: false };
	}
	if (licenseNumber) return { en: `NM License #${licenseNumber}`, es: `Licencia NM #${licenseNumber}`, numberPending: false };
	if (licenseClass) {
		return { en: `Licensed ${licenseClass} general contractor`, es: `Contratista general con licencia ${licenseClass}`, numberPending: true };
	}
	return null;
};

/** "30+ years of experience"; null if not set */
export const experienceLabel = (): { en: string; es: string } | null =>
	business.yearsExperience === null
		? null
		: { en: `${business.yearsExperience}+ years of experience`, es: `Más de ${business.yearsExperience} años de experiencia` };

/** (505) 555-1234 */
export const formatPhone = (digits: string): string => digits.replace(/^(\d{3})(\d{3})(\d{4})$/, '($1) $2-$3');

/** Facts still missing, for the dev-only banner. */
export const missingFacts = (): string[] =>
	[
		['legal name', business.legalName],
		['phone', business.phone],
		['email', business.email],
		['NM license number', business.licenseNumber],
		['years of experience', business.yearsExperience],
		['hours', business.hours],
	]
		.filter(([, value]) => value === null)
		.map(([label]) => String(label));
