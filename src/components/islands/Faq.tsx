import '../../styles/mantineBase';
import { Accordion } from '@mantine/core';
import { faq } from '../../content/faq';
import { useT } from '../../i18n/useT';
import IslandProvider from './IslandProvider';

const FaqInner = () => {
	const { language } = useT();

	return (
		<Accordion variant="separated" radius="md" chevronPosition="right" className="faq">
			{faq.map((item) => (
				<Accordion.Item key={item.id} value={item.id}>
					<Accordion.Control>{item.question[language]}</Accordion.Control>
					<Accordion.Panel>{item.answer[language]}</Accordion.Panel>
				</Accordion.Item>
			))}
		</Accordion>
	);
};

const Faq = () => (
	<IslandProvider>
		<FaqInner />
	</IslandProvider>
);

export default Faq;
