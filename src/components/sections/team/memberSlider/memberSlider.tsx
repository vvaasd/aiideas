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

type MemberSliderProps = {
  items: Member[];
  onSelect: (item: Member) => void;
  images: React.ImgHTMLAttributes<HTMLImageElement>[];
};

export const MemberSlider = ({
  items,
  images,
  onSelect,
}: MemberSliderProps) => {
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
              'basis-[186px] first:basis-[360px] first:[&>li]:w-[360px]'
            }>
            <div
              className={
                'rounded-card relative h-[538px] w-[186px] overflow-hidden'
              }>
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
                  {...images[member.index]}
                  alt={member.name}
                  className="absolute top-1/2 left-1/2 h-full w-[360px]! max-w-none -translate-x-1/2 -translate-y-1/2"
                />
              </Button>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};
