// import styles from './programmsAccordion.module.css';

import { Icon } from '@/components/icon';
import { PROGRAMMS } from '@/components/sections/programms/programms.const';
import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Accordion,
  AnchorButton,
} from '@/components/ui';

export const ProgrammsAccordion = () => {
  return (
    <Accordion type="multiple" className="mt-16">
      {PROGRAMMS.map(({ description, name, type }, index) => (
        <dl
          key={index}
          className="intersect-once not-intersect:opacity-0 intersect:motion-ease-spring-smooth intersect:motion-scale-x-in-30 mt-10 first:mt-0"
          suppressHydrationWarning>
          <AccordionItem
            value={'item-' + index}
            suppressHydrationWarning
            className="intersect-once not-intersect:opacity-0 intersect:motion-timing-spring-smooth intersect:motion-preset-focus intersect:motion-duration-500 intersect:motion-delay-100 group border-b-secondary transition-colors duration-200">
            <dt>
              <AccordionTrigger
                className="items-center pt-0 pb-10 hover:no-underline"
                insteadCross={
                  <AnchorButton size={'lg'} asChild>
                    <div>Подробнее</div>
                  </AnchorButton>
                }>
                <div className="flex items-center gap-4">
                  <Icon
                    name="star"
                    className="text-primary w-8 opacity-0 transition-opacity group-data-[state=open]:opacity-100"
                  />
                  <div className="-translate-x-12 transition-transform group-data-[state=open]:translate-x-0">
                    <p className="leading-sm text-primary text-4xl tracking-tight">
                      {type}
                    </p>
                    <h3 className="leading-sm text-5xl tracking-tight">
                      {name}
                    </h3>
                  </div>
                </div>
              </AccordionTrigger>
            </dt>
            <dd
              itemScope
              itemProp="acceptedAnswer"
              itemType="https://schema.org/Answer">
              <AccordionContent className="leading-sm flex pb-10 text-2xl tracking-tight">
                <p itemProp="text">{description}</p>
              </AccordionContent>
            </dd>
          </AccordionItem>
        </dl>
      ))}
    </Accordion>
  );
};
