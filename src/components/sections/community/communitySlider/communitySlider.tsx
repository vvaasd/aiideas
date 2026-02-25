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
      <CarouselContent
        className={cn('my-16 gap-4', 'max-desktop:my-8 max-desktop:gap-2')}>
        {COMMUNITIES.map(({ age, tag, text, title }, index) => (
          <CarouselItem
            key={index}
            suppressHydrationWarning
            className={cn(
              'basis-[389px]',
              'max-desktop:basis-[min(346px,87vw)]',
              {
                'intersect-once not-intersect:opacity-0 intersect:motion-preset-fade intersect:-motion-translate-y-in-25 intersect:motion-duration-1000':
                  index <= 1,
                'desktop:intersect-once desktop:not-intersect:opacity-0 desktop:intersect:motion-preset-fade desktop:intersect:-motion-translate-y-in-25 desktop:intersect:motion-duration-1000':
                  index === 2,
                'motion-delay-100': index === 1,
                'motion-delay-200': index === 2,
                'motion-delay-300': index === 3,
              }
            )}>
            <div
              key={index}
              className={cn(
                'group rounded-card shadow-widget hover:bg-primary hover:text-foreground-constant v z-1 flex h-full w-[389px] flex-col justify-between transition-colors duration-300',
                'max-desktop:w-[min(346px,87vw)]'
              )}>
              <div className={cn('p-8', 'max-desktop:px-4')}>
                <div
                  className={cn(
                    'flex items-center justify-between gap-8',
                    'max-desktop:gap-2'
                  )}>
                  <div className="text-secondary max-desktop:gap-0 flex gap-2 text-sm">
                    {[age, tag].map((item) => (
                      <span
                        key={item}
                        className={cn(
                          'group-hover:bg-background-constant group-hover:text-secondary-constant leading-sm rounded-full p-[10px] transition-colors duration-300',
                          'max-desktop:text-xs max-desktop:p-2 max-desktop:pr-0'
                        )}>
                        {item}
                      </span>
                    ))}
                  </div>
                  <Icon
                    name="star"
                    className="text-primary group-hover:text-foreground-constant size-8 duration-300"
                  />
                </div>
                <h3
                  className={cn(
                    'leading-sm mt-14 text-[64px] tracking-tight',
                    'max-desktop:mt-10 max-desktop:text-fluid-10-12'
                  )}>
                  {title}
                </h3>
                <p
                  className={cn(
                    'leading-sm pt-4 text-2xl tracking-tight',
                    'max-desktop:text-base'
                  )}>
                  {text}
                </p>
              </div>

              <div className="rounded-card relative overflow-hidden">
                <img {...images[index]} alt={title} className="size-auto" />
                <AnchorButton
                  variant={'glass'}
                  href={'#' + ANCHOR_IDS.programms}
                  className={cn(
                    'absolute bottom-8 left-8 p-0',
                    'max-desktop:bottom-6 max-desktop:left-6'
                  )}>
                  <InsideGlassButton icon="arrow-right-masked">
                    Узнать больше
                  </InsideGlassButton>
                </AnchorButton>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};
