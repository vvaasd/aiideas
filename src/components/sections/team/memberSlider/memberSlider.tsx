// import styles from './memberSlider.module.css';

import type { CarouselApi } from '@/components/ui/carousel';
import type { Member } from '../team.types';
import {
  Button,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselMoveButtons,
} from '@/components/ui';
import { useState } from 'react';
import { cn } from '@/lib';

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
            className={cn(
              'basis-[186px] first:basis-[360px] first:[&>div]:w-[360px]',
              'max-desktop:basis-[114px] max-desktop:first:basis-[220px] max-desktop:first:[&>div]:w-[220px]'
            )}>
            <div
              className={cn(
                'rounded-card max-desktop:h-[329px] relative h-[538px] w-[186px] overflow-hidden',
                'max-desktop:h-[329px] max-desktop:w-[114px]'
              )}>
              <Button
                size={'none'}
                variant={'ghost'}
                aria-label={member.position + ' ' + member.name}
                onClick={() => {
                  api?.scrollTo(0);
                  onSelect(member);
                }}>
                <img
                  width="390"
                  height="538"
                  {...images[member.index]}
                  alt={member.name}
                  className={cn(
                    'absolute top-1/2 left-1/2 h-full w-[360px]! max-w-none -translate-x-1/2 -translate-y-1/2',
                    'max-desktop:w-[220px]!'
                  )}
                />
              </Button>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselMoveButtons className="desktop:absolute max-desktop:px-4 -top-36 right-30" />
    </Carousel>
  );
};
