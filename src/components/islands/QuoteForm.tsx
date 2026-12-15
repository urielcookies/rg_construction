import '../../styles/mantineBase';
import { Alert, Button, NativeSelect, SimpleGrid, Stack, Textarea, TextInput } from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { find, head, keys } from 'lodash-es';
import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import { business, formatPhone } from '../../content/business';
import { services } from '../../content/services';
import { useT } from '../../i18n/useT';
import { formatPhoneInput, initialQuoteValues, QUOTE_LIMITS, quoteSchema, sendQuote, type QuoteResult, type QuoteValues } from '../../lib/quoteForm';
import IslandProvider from './IslandProvider';

type Status = 'idle' | 'sending' | QuoteResult;

// Production EversCodeAPI; a local .env can point it somewhere else for testing
const API_URL = import.meta.env.PUBLIC_QUOTE_API_URL ?? 'https://everscodeapi-production.up.railway.app';
const PHONE = business.phone ? formatPhone(business.phone) : '';

const QuoteFormInner = () => {
	const { t, language } = useT();
	const [status, setStatus] = useState<Status>('idle');
	const formRef = useRef<HTMLFormElement>(null);
	const validate = useMemo(() => schemaResolver(quoteSchema(t.form), { sync: true }), [t]);

	const form = useForm<QuoteValues>({ initialValues: initialQuoteValues, validate, validateInputOnBlur: true });

	const serviceOptions = [
		{ value: '', label: t.form.servicePlaceholder, disabled: true },
		...services.map((service) => ({ value: service.id, label: service.title[language] })),
		{ value: 'other', label: t.form.serviceOther },
	];

	const phoneProps = form.getInputProps('phone');
	const handlePhoneChange = (event: ChangeEvent<HTMLInputElement>) => form.setFieldValue('phone', formatPhoneInput(event.currentTarget.value));

	const handleSubmit = async (values: QuoteValues) => {
		setStatus('sending');
		// The email always arrives in English, whatever language the visitor used
		const serviceLabel = find(services, (service) => service.id === values.service)?.title.en ?? (values.service === 'other' ? 'Other / not sure' : '');
		try {
			const result = await sendQuote(API_URL, values, serviceLabel);
			setStatus(result);
			if (result === 'sent') form.reset();
		} catch {
			setStatus('error');
		}
	};

	// Puts the cursor in the first field that needs fixing, so phone users don't have to hunt for it
	const focusFirstError = (errors: Record<string, unknown>) => {
		const firstField = head(keys(errors));
		if (firstField) formRef.current?.querySelector<HTMLElement>(`[name="${firstField}"]`)?.focus();
	};

	if (status === 'sent') {
		return (
			<div className="quote-success" role="status">
				<span className="quote-success-icon ei-pop-in" aria-hidden="true">
					<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
						<path d="M20 6 9 17l-5-5" />
					</svg>
				</span>
				<h3>{t.form.successTitle}</h3>
				<p>{t.form.successBody(PHONE)}</p>
				<Button variant="default" onClick={() => setStatus('idle')}>
					{t.form.sendAnother}
				</Button>
			</div>
		);
	}

	// Without an API URL the form can't send. Say so and give the phone number instead of a dead button
	if (!API_URL) {
		return (
			<Alert color="yellow" title={t.form.unavailableTitle}>
				{t.form.unavailableBody(PHONE)}
				{import.meta.env.DEV && <p className="quote-dev-note">{t.form.notConfigured}</p>}
			</Alert>
		);
	}

	return (
		<form ref={formRef} onSubmit={form.onSubmit(handleSubmit, focusFirstError)} noValidate>
			<Stack gap="sm">
				<TextInput label={t.form.name} name="name" autoComplete="name" maxLength={QUOTE_LIMITS.name} withAsterisk {...form.getInputProps('name')} />
				<div>
					<SimpleGrid cols={{ base: 1, xs: 2 }} spacing="sm">
						<TextInput
							label={t.form.phone}
							name="phone"
							type="tel"
							inputMode="tel"
							autoComplete="tel"
							maxLength={QUOTE_LIMITS.phone}
							{...phoneProps}
							onChange={handlePhoneChange}
						/>
						<TextInput label={t.form.email} name="email" type="email" autoComplete="email" maxLength={QUOTE_LIMITS.email} {...form.getInputProps('email')} />
					</SimpleGrid>
					<p className="quote-hint">{t.form.contactHint}</p>
				</div>
				<SimpleGrid cols={{ base: 1, xs: 2 }} spacing="sm">
					<TextInput
						label={t.form.city}
						name="city"
						placeholder={t.form.cityPlaceholder}
						autoComplete="address-level2"
						maxLength={QUOTE_LIMITS.city}
						{...form.getInputProps('city')}
					/>
					<NativeSelect label={t.form.service} name="service" data={serviceOptions} {...form.getInputProps('service')} />
				</SimpleGrid>
				<Textarea
					label={t.form.message}
					name="message"
					placeholder={t.form.messagePlaceholder}
					withAsterisk
					autosize
					minRows={3}
					maxRows={8}
					maxLength={QUOTE_LIMITS.message}
					{...form.getInputProps('message')}
				/>

				<input type="checkbox" name="botcheck" className="visually-hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" {...form.getInputProps('botcheck', { type: 'checkbox' })} />

				{status === 'error' && (
					<Alert color="red" title={t.form.errorTitle} className="ei-fade-up" role="alert">
						{t.form.errorBody(PHONE)}
					</Alert>
				)}
				{status === 'rate-limited' && (
					<Alert color="yellow" title={t.form.rateLimitedTitle} className="ei-fade-up" role="alert">
						{t.form.rateLimitedBody(PHONE)}
					</Alert>
				)}

				<Button type="submit" size="md" fullWidth loading={status === 'sending'}>
					{t.form.submit}
				</Button>
			</Stack>
		</form>
	);
};

const QuoteForm = () => (
	<IslandProvider>
		<QuoteFormInner />
	</IslandProvider>
);

export default QuoteForm;
