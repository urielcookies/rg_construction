import '../../styles/mantineBase';
import { ActionIcon, Chip, Group, Modal, UnstyledButton } from '@mantine/core';
import { useHotkeys } from '@mantine/hooks';
import { filter, find, includes, map, uniq } from 'lodash-es';
import { useRef, useState } from 'react';
import { services, type ServiceId } from '../../content/services';
import { useT } from '../../i18n/useT';
import IslandProvider from './IslandProvider';
import { useGridFlip } from './useGridFlip';

/** A project photo already resized by Astro (see projects.astro), so React only renders the result. */
export interface GalleryItem {
	id: string;
	service: ServiceId;
	city: string | null;
	caption: { en: string; es: string };
	thumb: { src: string; srcSet: string; width: number; height: number };
	full: { src: string; width: number; height: number };
}

interface ProjectGalleryProps {
	items: GalleryItem[];
}

const ALL = 'all';

const Arrow = ({ direction }: { direction: 'left' | 'right' }) => (
	<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<path d={direction === 'left' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6'} />
	</svg>
);

const ProjectGalleryInner = ({ items }: ProjectGalleryProps) => {
	const { t, language } = useT();
	const [activeFilter, setActiveFilter] = useState<string>(ALL);
	const [openIndex, setOpenIndex] = useState<number | null>(null);
	const gridRef = useRef<HTMLUListElement>(null);

	const usedServices = uniq(map(items, 'service'));
	const filterOptions = filter(services, (service) => includes(usedServices, service.id));
	const visible = activeFilter === ALL ? items : filter(items, { service: activeFilter as ServiceId });

	useGridFlip(gridRef, map(visible, 'id').join());

	const current = openIndex === null ? null : visible[openIndex];
	const step = (delta: number) => setOpenIndex((index) => (index === null ? null : (index + delta + visible.length) % visible.length));

	useHotkeys([
		['ArrowLeft', () => openIndex !== null && step(-1)],
		['ArrowRight', () => openIndex !== null && step(1)],
	]);

	if (items.length === 0) {
		return <p className="gallery-empty">{t.gallery.empty}</p>;
	}

	const captionFor = (item: GalleryItem) => [item.caption[language], item.city].filter(Boolean).join(' · ');

	return (
		<>
			{filterOptions.length > 1 && (
				<Chip.Group multiple={false} value={activeFilter} onChange={setActiveFilter}>
					<Group gap="xs" justify="center" className="gallery-filters" role="group" aria-label={t.gallery.filterLabel}>
						<Chip value={ALL} variant="outline">
							{t.gallery.all}
						</Chip>
						{filterOptions.map((service) => (
							<Chip key={service.id} value={service.id} variant="outline">
								{service.title[language]}
							</Chip>
						))}
					</Group>
				</Chip.Group>
			)}

			<ul className="gallery-grid" ref={gridRef}>
				{visible.map((item, index) => (
					<li key={item.id} data-flip-id={item.id}>
						<UnstyledButton className="gallery-tile" onClick={() => setOpenIndex(index)} aria-label={`${t.gallery.open}: ${captionFor(item)}`}>
							<img
								src={item.thumb.src}
								srcSet={item.thumb.srcSet || undefined}
								sizes="(min-width: 62em) 360px, (min-width: 36em) 50vw, 100vw"
								width={item.thumb.width}
								height={item.thumb.height}
								alt=""
								loading="lazy"
								decoding="async"
							/>
							<span className="gallery-caption">
								<span className="gallery-tag">{find(services, { id: item.service })?.title[language]}</span>
								<span>{captionFor(item)}</span>
							</span>
						</UnstyledButton>
					</li>
				))}
			</ul>

			<Modal
				opened={current !== null}
				onClose={() => setOpenIndex(null)}
				size="xl"
				centered
				title={openIndex !== null ? t.gallery.count(openIndex + 1, visible.length) : ''}
				closeButtonProps={{ 'aria-label': t.gallery.close }}
			>
				{current && (
					<figure className="lightbox">
						<img key={current.id} src={current.full.src} width={current.full.width} height={current.full.height} alt={captionFor(current)} className="ei-fade-up" />
						<figcaption>{captionFor(current)}</figcaption>
						{visible.length > 1 && (
							<Group justify="center" gap="sm">
								<ActionIcon variant="default" size="xl" radius="xl" onClick={() => step(-1)} aria-label={t.gallery.previous}>
									<Arrow direction="left" />
								</ActionIcon>
								<ActionIcon variant="default" size="xl" radius="xl" onClick={() => step(1)} aria-label={t.gallery.next}>
									<Arrow direction="right" />
								</ActionIcon>
							</Group>
						)}
					</figure>
				)}
			</Modal>
		</>
	);
};

const ProjectGallery = (props: ProjectGalleryProps) => (
	<IslandProvider>
		<ProjectGalleryInner {...props} />
	</IslandProvider>
);

export default ProjectGallery;
