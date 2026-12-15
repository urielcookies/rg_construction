/** English text for the React islands. Static Astro text uses `<T en="…" es="…" />` instead. */
export const en = {
	form: {
		name: 'Name',
		phone: 'Phone',
		email: 'Email',
		contactHint: 'A phone number or an email, so we can get back to you',
		city: 'City',
		cityPlaceholder: 'e.g. Rio Rancho',
		service: 'Type of work',
		servicePlaceholder: 'Choose one',
		serviceOther: 'Other / not sure',
		message: 'Tell us about the job',
		messagePlaceholder: 'What needs work, roughly how big, and when you’d like it done',
		submit: 'Send request',
		required: 'Required',
		invalidEmail: 'Enter a valid email',
		invalidPhone: 'Enter a valid phone number',
		needContact: 'Add a phone number or an email',
		successTitle: 'Request sent',
		successBody: (phone: string) => `Thanks! We’ll get back to you soon. If it’s urgent, call ${phone}.`,
		sendAnother: 'Send another request',
		errorTitle: 'The request didn’t go through',
		errorBody: (phone: string) => `Please try again in a moment, or call us at ${phone}.`,
		rateLimitedTitle: 'We already have your requests',
		rateLimitedBody: (phone: string) => `You’ve sent a few requests today. Please call ${phone}, or try again tomorrow.`,
		notConfigured: 'The form isn’t connected yet (missing PUBLIC_QUOTE_API_URL).',
		unavailableTitle: 'Online requests aren’t available right now',
		unavailableBody: (phone: string) => `Please call or text us at ${phone}.`,
	},

	gallery: {
		all: 'All',
		filterLabel: 'Filter projects by type of work',
		empty: 'Project photos are coming soon.',
		open: 'Open photo',
		previous: 'Previous photo',
		next: 'Next photo',
		close: 'Close',
		count: (current: number, total: number) => `${current} of ${total}`,
	},
};

export type Messages = typeof en;
