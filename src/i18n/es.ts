import type { Messages } from './en';

/** Spanish text for the React islands. Typed against `en`, so a missing phrase is a type error. */
export const es: Messages = {
	form: {
		name: 'Nombre',
		phone: 'Teléfono',
		email: 'Correo electrónico',
		contactHint: 'Un teléfono o un correo, para poder responderle',
		city: 'Ciudad',
		cityPlaceholder: 'p. ej. Rio Rancho',
		service: 'Tipo de trabajo',
		servicePlaceholder: 'Elija uno',
		serviceOther: 'Otro / no estoy seguro',
		message: 'Cuéntenos sobre el trabajo',
		messagePlaceholder: 'Qué necesita arreglo, más o menos de qué tamaño y para cuándo lo necesita',
		submit: 'Enviar solicitud',
		required: 'Obligatorio',
		invalidEmail: 'Escriba un correo válido',
		invalidPhone: 'Escriba un teléfono válido',
		needContact: 'Agregue un teléfono o un correo',
		successTitle: 'Solicitud enviada',
		successBody: (phone: string) => `¡Gracias! Le responderemos pronto. Si es urgente, llame al ${phone}.`,
		sendAnother: 'Enviar otra solicitud',
		errorTitle: 'No se pudo enviar la solicitud',
		errorBody: (phone: string) => `Inténtelo de nuevo en un momento o llámenos al ${phone}.`,
		rateLimitedTitle: 'Ya recibimos sus solicitudes',
		rateLimitedBody: (phone: string) => `Ya envió varias solicitudes hoy. Llame al ${phone} o inténtelo de nuevo mañana.`,
		notConfigured: 'El formulario aún no está conectado (falta PUBLIC_QUOTE_API_URL).',
		unavailableTitle: 'Las solicitudes en línea no están disponibles por ahora',
		unavailableBody: (phone: string) => `Llámenos o mándenos un mensaje al ${phone}.`,
	},

	gallery: {
		all: 'Todos',
		filterLabel: 'Filtrar proyectos por tipo de trabajo',
		empty: 'Pronto habrá fotos de proyectos.',
		open: 'Abrir foto',
		previous: 'Foto anterior',
		next: 'Foto siguiente',
		close: 'Cerrar',
		count: (current: number, total: number) => `${current} de ${total}`,
	},
};
