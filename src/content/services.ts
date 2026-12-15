export type ServiceId =
	| 'stucco-repair'
	| 'new-stucco'
	| 'eifs'
	| 'masonry'
	| 'concrete'
	| 'stone-tile'
	| 'restucco'
	| 'parapets'
	| 'color-coat'
	| 'contractors';

export interface Service {
	id: ServiceId;
	/** Inline SVG path data for the 24×24 icon */
	icon: string;
	title: { en: string; es: string };
	summary: { en: string; es: string };
	details: { en: string; es: string };
}

// DRAFT copy: review with the family before launch
export const services: Service[] = [
	{
		id: 'stucco-repair',
		icon: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z',
		title: { en: 'Stucco repair', es: 'Reparación de estuco' },
		summary: {
			en: 'Cracks, holes and damaged sections patched and blended into the existing wall.',
			es: 'Grietas, agujeros y partes dañadas reparadas y emparejadas con la pared existente.',
		},
		details: {
			en: 'Small cracks can let water behind the wall. We cut out the damaged area, rebuild the layers and finish the patch to match the texture around it.',
			es: 'Las grietas pequeñas pueden dejar pasar el agua detrás de la pared. Quitamos la parte dañada, reconstruimos las capas y terminamos el parche con la misma textura que el resto.',
		},
	},
	{
		id: 'new-stucco',
		icon: 'M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6',
		title: { en: 'New stucco, lath & plaster', es: 'Estuco, malla y yeso nuevo' },
		summary: {
			en: 'Full stucco and plaster systems for new homes, additions and commercial buildings.',
			es: 'Sistemas completos de estuco y yeso para casas nuevas, ampliaciones y edificios comerciales.',
		},
		details: {
			en: 'From lath and scratch coat to the final finish, inside or out.',
			es: 'Desde la malla y la primera capa hasta el acabado final, por dentro o por fuera.',
		},
	},
	{
		id: 'eifs',
		icon: 'M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
		title: { en: 'EIFS', es: 'EIFS' },
		summary: {
			en: 'Exterior insulation and finish systems, installed new or repaired.',
			es: 'Sistemas de aislamiento y acabado exterior, nuevos o reparados.',
		},
		details: {
			en: 'EIFS adds insulation under a stucco-like finish. We install new systems and repair damaged or soft sections on existing ones.',
			es: 'El EIFS agrega aislamiento debajo de un acabado parecido al estuco. Instalamos sistemas nuevos y reparamos partes dañadas o blandas en los existentes.',
		},
	},
	{
		id: 'masonry',
		icon: 'M3 5h18v14H3zM3 9.67h18M3 14.33h18M8 5v4.67M16 5v4.67M12 9.67v4.66M8 14.33V19M16 14.33V19',
		title: { en: 'Masonry', es: 'Mampostería' },
		summary: {
			en: 'Block and brick walls, columns and repairs.',
			es: 'Paredes de block y ladrillo, columnas y reparaciones.',
		},
		details: {
			en: 'From new block walls to repairing and repointing existing masonry.',
			es: 'Desde paredes de block nuevas hasta la reparación y el rejunteo de mampostería existente.',
		},
	},
	{
		id: 'concrete',
		icon: 'M3 20h18M5 20l2-9h10l2 9M9 11V7a3 3 0 0 1 6 0v4',
		title: { en: 'Concrete', es: 'Concreto' },
		summary: {
			en: 'Slabs, footings, sidewalks and patios.',
			es: 'Losas, cimientos, banquetas y patios.',
		},
		details: {
			en: 'Concrete work for new construction and repairs, commercial or residential.',
			es: 'Trabajos de concreto para construcción nueva y reparaciones, comerciales o residenciales.',
		},
	},
	{
		id: 'stone-tile',
		icon: 'M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z',
		title: { en: 'Stone & tile', es: 'Piedra y azulejo' },
		summary: {
			en: 'Stone veneer, stone accents and tile installation.',
			es: 'Chapa de piedra, detalles de piedra e instalación de azulejo.',
		},
		details: {
			en: 'Stone veneer on walls and columns, and tile for floors, walls and outdoor areas.',
			es: 'Chapa de piedra en paredes y columnas, y azulejo para pisos, paredes y áreas exteriores.',
		},
	},
	{
		id: 'restucco',
		icon: 'M4 4h16v16H4zM4 9h16M4 14h16M9 4v5M15 9v5M9 14v6',
		title: { en: 'Re-stucco & exterior walls', es: 'Reestucado y paredes exteriores' },
		summary: {
			en: 'New finish over existing walls when patching is no longer enough.',
			es: 'Acabado nuevo sobre paredes existentes cuando ya no basta con parchar.',
		},
		details: {
			en: 'When a wall has many cracks or old repairs, a full new finish can cost less in the long run than patching again and again.',
			es: 'Cuando una pared tiene muchas grietas o reparaciones viejas, un acabado completo puede salir más barato a la larga que parchar una y otra vez.',
		},
	},
	{
		id: 'parapets',
		icon: 'M3 21V9h4V5h4v4h2V5h4v4h4v12z',
		title: { en: 'Parapet rebuild & repair', es: 'Reconstrucción de parapetos' },
		summary: {
			en: 'Repair and refinish of parapet walls, a common source of leaks on flat roofs.',
			es: 'Reparación y acabado de parapetos, una causa común de goteras en techos planos.',
		},
		details: {
			en: 'Parapets take the most sun and water on a flat-roof building. We repair cracked and separated sections and refinish them to match.',
			es: 'Los parapetos reciben más sol y agua que el resto del edificio. Reparamos las partes agrietadas o separadas y les damos el mismo acabado.',
		},
	},
	{
		id: 'color-coat',
		icon: 'M19 11H5a2 2 0 0 0-2 2v0a2 2 0 0 0 2 2h1v6h4v-6h9a2 2 0 0 0 2-2v0a2 2 0 0 0-2-2zM7 11V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v6',
		title: { en: 'Color coats', es: 'Capa de color' },
		summary: {
			en: 'A fresh finish coat to bring back faded or patchy walls.',
			es: 'Una nueva capa de acabado para paredes descoloridas o manchadas.',
		},
		details: {
			en: 'A good option when the wall is sound but the color has faded or old patches show through.',
			es: 'Una buena opción cuando la pared está en buen estado pero el color se ha desgastado o se notan los parches viejos.',
		},
	},
	{
		id: 'contractors',
		icon: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
		title: { en: 'Work for general contractors', es: 'Trabajo para contratistas' },
		summary: {
			en: 'Stucco and plaster scopes for general contractors, from a single wall to a whole exterior.',
			es: 'Trabajos de estuco y yeso para contratistas generales, desde una pared hasta todo el exterior.',
		},
		details: {
			en: 'Most of our work is subcontracted for general contractors. Send us the plans or scope and we’ll get you a written price.',
			es: 'La mayor parte de nuestro trabajo es como subcontratistas. Mándenos los planos o el alcance del trabajo y le damos un precio por escrito.',
		},
	},
];
