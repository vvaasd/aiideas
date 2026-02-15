// import styles from './faqAccordion.module.css';

import { FAQ } from '../faq.const';
import { Icon } from '../../../icon/icon';
import {
  AccordionItem,
  AccordionTrigger,
  Accordion,
  AccordionContent,
} from '@/components/ui';

export const FaqAccordion = () => {
  return (
    <Accordion type="multiple" className="mt-16">
      {FAQ.map(({ answer, question }, index) => (
        <dl key={index} className="mt-10 first:mt-0">
          <AccordionItem
            value={'item-' + index}
            className="group border-b-secondary transition-colors duration-200">
            <dt>
              <AccordionTrigger className="pt-0 pb-10 hover:no-underline">
                <div className="flex items-center gap-4">
                  <Icon
                    name="star"
                    className="text-primary w-8 opacity-0 transition-opacity group-data-[state=open]:opacity-100"
                  />
                  <p className="leading-sm -translate-x-12 text-4xl tracking-tight transition-transform group-data-[state=open]:translate-x-0">
                    {question}
                  </p>
                </div>
              </AccordionTrigger>
            </dt>
            <AccordionContent className="text-secondary leading-sm pb-10 text-2xl tracking-tight">
              <dd
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer">
                <p itemProp="text" className="max-w-[50%]">
                  {answer}
                </p>
              </dd>
            </AccordionContent>
          </AccordionItem>
        </dl>
      ))}
    </Accordion>
  );
};
