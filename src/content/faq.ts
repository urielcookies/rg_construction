export interface FaqItem {
	id: string;
	question: { en: string; es: string };
	answer: { en: string; es: string };
}

// DRAFT copy: review with the family before launch. Add an insurance answer once confirmed.
export const faq: FaqItem[] = [
	{
		id: 'contractors',
		question: { en: 'Do you work with general contractors?', es: '¿Trabajan con contratistas generales?' },
		answer: {
			en: 'Yes. Most of our work is subcontracted for general contractors. Send us the plans or scope and we’ll get you a written price.',
			es: 'Sí. La mayor parte de nuestro trabajo es como subcontratistas. Mándenos los planos o el alcance del trabajo y le damos un precio por escrito.',
		},
	},
	{
		id: 'licensed',
		question: { en: 'Are you licensed?', es: '¿Tienen licencia?' },
		answer: {
			en: 'Yes. We hold a New Mexico GB-98 general building license.',
			es: 'Sí. Tenemos licencia de construcción general GB-98 de Nuevo México.',
		},
	},
	{
		id: 'commercial',
		question: { en: 'Do you do commercial work?', es: '¿Hacen trabajos comerciales?' },
		answer: {
			en: 'Yes. We work on commercial and residential projects, from new construction to restoration.',
			es: 'Sí. Trabajamos en proyectos comerciales y residenciales, desde construcción nueva hasta restauración.',
		},
	},
	{
		id: 'small-jobs',
		question: { en: 'Do you take small repair jobs?', es: '¿Hacen reparaciones pequeñas?' },
		answer: {
			en: 'Yes. Patch and repair work is a big part of what we do, from a single crack to a damaged section of wall.',
			es: 'Sí. Las reparaciones son una parte importante de nuestro trabajo, desde una sola grieta hasta una sección dañada de la pared.',
		},
	},
	{
		id: 'estimate',
		question: { en: 'How does the estimate work?', es: '¿Cómo funciona la cotización?' },
		answer: {
			en: 'We look at the job first, then give you a written estimate with the price and the scope before any work starts.',
			es: 'Primero revisamos el trabajo y luego le damos una cotización por escrito con el precio y lo que incluye, antes de empezar.',
		},
	},
	{
		id: 'repair-or-restucco',
		question: { en: 'Should I repair or re-stucco?', es: '¿Me conviene reparar o volver a estucar?' },
		answer: {
			en: 'It depends on how much of the wall is damaged. A few cracks can usually be patched; a wall with many cracks or old repairs may be better with a new finish. We’ll tell you what we see.',
			es: 'Depende de cuánto de la pared esté dañado. Unas cuantas grietas normalmente se pueden parchar; una pared con muchas grietas o reparaciones viejas puede quedar mejor con un acabado nuevo. Le decimos lo que vemos.',
		},
	},
	{
		id: 'area',
		question: { en: 'What areas do you serve?', es: '¿En qué áreas trabajan?' },
		answer: {
			en: 'Rio Rancho, Albuquerque and the surrounding area. If you’re not sure we cover your location, just ask.',
			es: 'Rio Rancho, Albuquerque y sus alrededores. Si no está seguro de que lleguemos a su zona, pregúntenos.',
		},
	},
];
