// import styles from './communitySlider.module.css';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  AnchorButton,
  InsideGlassButton,
} from '@/components/ui';
import { COMMUNITIES } from '../community.const';
import { Icon } from '@/components';
import { ANCHOR_IDS } from '@/const';
import { cn } from '@/lib';

type CommunitySliderProps = {
  images: React.ImgHTMLAttributes<HTMLImageElement>[];
};

export const CommunitySlider = ({ images }: CommunitySliderProps) => {
  return (
    <Carousel
      opts={{
        align: 'start',
        dragFree: true,
      }}>
      <CarouselContent className={'my-16 gap-2'}>
        {COMMUNITIES.map(({ age, imageAlt, tag, text, title }, index) => (
          <CarouselItem
            key={index}
            className={cn(
              'basis-[389px]',
              'not-intersect:opacity-0 intersect:motion-preset-fade intersect:-motion-translate-y-in-25 intersect:motion-duration-1000',
              {
                'motion-delay-100': index === 1,
                'motion-delay-200': index === 2,
                'motion-delay-300': index === 3,
                'motion-delay-400': index === 4,
              }
            )}>
            <li
              key={index}
              className="group rounded-card shadow-widget hover:bg-primary hover:text-foreground-constant v z-1 flex h-full w-[389px] flex-col justify-between transition-colors duration-300">
              <div className="p-8">
                <div className="flex items-center justify-between gap-8">
                  <div className="text-secondary flex gap-2 text-sm">
                    <span className="group-hover:bg-background-constant group-hover:text-secondary-constant leading-sm rounded-full p-[10px] transition-colors duration-300">
                      {age}
                    </span>
                    <span className="group-hover:bg-background-constant group-hover:text-secondary-constant leading-sm rounded-full p-[10px] transition-colors duration-300">
                      {tag}
                    </span>
                  </div>
                  <Icon
                    name="star"
                    className="text-primary group-hover:text-foreground-constant size-8 duration-300"
                  />
                </div>
                <h3 className="leading-sm mt-14 text-[64px] tracking-tight">
                  {title}
                </h3>
                <p className="leading-sm pt-4 text-2xl tracking-tight">
                  {text}
                </p>
              </div>

              <div className="rounded-card relative h-[303px] overflow-hidden">
                <img {...images[index]} alt={imageAlt} className="size-auto" />
                <AnchorButton
                  variant={'glass'}
                  href={'#' + ANCHOR_IDS.programms}
                  className="absolute bottom-8 left-8 p-0">
                  <InsideGlassButton icon="arrow-right-masked">
                    Узнать больше
                  </InsideGlassButton>
                </AnchorButton>
              </div>
            </li>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};
