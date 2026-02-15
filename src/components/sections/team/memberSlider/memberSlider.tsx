// import styles from './memberSlider.module.css';

import type { CarouselApi } from '@/components/ui/carousel';
import type { Member } from '../team.types';
import {
  Button,
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui';
import { useState } from 'react';

type MemberSliderProps = { items: Member[]; onSelect: (item: Member) => void };

export const MemberSlider = ({ items, onSelect }: MemberSliderProps) => {
  const [api, setApi] = useState<CarouselApi>();

  return (
    <Carousel
      className="min-w-0"
      opts={{
        align: 'start',
        dragFree: true,
      }}
      setApi={setApi}>
      <CarouselContent className="gap-2 pl-0">
        {items.map((member) => (
          <CarouselItem
            key={member.name}
            className={
              'basis-[186px] first:basis-[390px] first:[&>li]:w-[390px]'
            }>
            <li className="rounded-card relative h-[538px] w-[186px] overflow-hidden">
              <Button
                size={'none'}
                variant={'ghost'}
                aria-label={member.position + ' ' + member.name}
                onClick={() => {
                  api?.scrollPrev();
                  onSelect(member);
                }}>
                <img
                  width="390"
                  height="538"
                  src={member.photo.src}
                  alt={member.name}
                  className="absolute top-1/2 left-1/2 h-full w-[390px]! max-w-none -translate-x-1/2 -translate-y-1/2"
                />
              </Button>
            </li>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};
