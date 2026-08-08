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
import { cn } from '@/lib';

export const ProgrammsAccordion = () => {
  return (
    <Accordion type="multiple" className="max-desktop:mt-8 mt-16">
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
                className={cn(
                  'items-center pt-0 pb-10 hover:no-underline',
                  'max-desktop:pb-6'
                )}
                insteadCross={
                  <AnchorButton
                    size={'lg'}
                    asChild
                    className="max-desktop:text-xs max-desktop:px-4 max-desktop:py-3">
                    <div>Подробнее</div>
                  </AnchorButton>
                }>
                <div
                  className={cn(
                    'flex items-center gap-4',
                    'max-desktop:gap-2'
                  )}>
                  <Icon
                    name="star"
                    className={cn(
                      'text-primary w-8 shrink-0 opacity-0 transition-opacity group-data-[state=open]:opacity-100',
                      'max-desktop:w-5'
                    )}
                  />
                  <div
                    className={cn(
                      '-translate-x-12 transition-transform group-data-[state=open]:translate-x-0',
                      'max-desktop:-translate-x-7'
                    )}>
                    <p
                      className={cn(
                        'leading-sm text-primary text-4xl tracking-tight',
                        'max-desktop:text-xl'
                      )}>
                      {type}
                    </p>
                    <h3
                      className={cn(
                        'leading-sm text-5xl tracking-tight',
                        'max-desktop:text-2xl'
                      )}>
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
              <AccordionContent
                className={cn(
                  'leading-sm flex pb-10 text-2xl tracking-tight',
                  'max-desktop:pb-6 max-desktop:text-base'
                )}>
                {description}
              </AccordionContent>
            </dd>
          </AccordionItem>
        </dl>
      ))}
    </Accordion>
  );
};
