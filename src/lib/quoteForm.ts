import { trim, trimEnd } from 'lodash-es';
import { z } from 'zod';
import type { Messages } from '../i18n/en';

export const initialQuoteValues = {
	name: '',
	phone: '',
	email: '',
	city: '',
	service: '',
	message: '',
	// Honeypot: hidden from people, bots fill it in. The API ignores submissions where it's checked
	botcheck: false,
};

export type QuoteValues = typeof initialQuoteValues;

/** Same limits as the API's QuoteRequestIn, so a long entry fails here with a message instead of there */
export const QUOTE_LIMITS = { name: 200, phone: 40, email: 254, city: 120, message: 5000 } as const;

const PHONE_DIGITS = /^\+?1?\d{10}$/;

/** Formats a US number as it's typed: 5055550100 → (505) 555-0100. Anything else (e.g. +52…) is left alone */
export const formatPhoneInput = (value: string): string => {
	if (value.trim().startsWith('+')) return value;
	const digits = value.replace(/\D/g, '').slice(0, 10);
	if (digits.length < 4) return digits;
	if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
	return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
};

/** Validation with messages in the current language. */
export const quoteSchema = (t: Messages['form']) =>
	z
		.object({
			name: z.string().trim().min(1, t.required).max(QUOTE_LIMITS.name),
			phone: z
				.string()
				.trim()
				.refine((value) => value === '' || PHONE_DIGITS.test(value.replace(/[\s().-]/g, '')), t.invalidPhone),
			email: z
				.string()
				.trim()
				.max(QUOTE_LIMITS.email)
				.refine((value) => value === '' || z.email().safeParse(value).success, t.invalidEmail),
			city: z.string().max(QUOTE_LIMITS.city),
			service: z.string(),
			message: z.string().trim().min(1, t.required).max(QUOTE_LIMITS.message),
			botcheck: z.boolean(),
		})
		.refine((values) => trim(values.phone) !== '' || trim(values.email) !== '', { message: t.needContact, path: ['phone'] });

export type QuoteResult = 'sent' | 'rate-limited' | 'error';

/** Sends the request to EversCodeAPI, which saves it and emails it to the business. */
export const sendQuote = async (apiUrl: string, values: QuoteValues, serviceLabel: string): Promise<QuoteResult> => {
	const response = await fetch(`${trimEnd(apiUrl, '/')}/rg-construction/quote`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
		body: JSON.stringify({
			name: trim(values.name),
			phone: trim(values.phone),
			email: trim(values.email),
			city: trim(values.city),
			service: serviceLabel,
			message: trim(values.message),
			botcheck: values.botcheck,
		}),
		// A hung connection shows the error (with the phone number) instead of spinning forever
		signal: AbortSignal.timeout(15_000),
	});
	if (response.status === 429) return 'rate-limited';
	const result: unknown = await response.json().catch(() => null);
	return response.ok && z.object({ success: z.literal(true) }).safeParse(result).success ? 'sent' : 'error';
};
