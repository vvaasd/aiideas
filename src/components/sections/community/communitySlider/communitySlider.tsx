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

export const CommunitySlider = () => {
  return (
    <Carousel
      opts={{
        align: 'start',
        dragFree: true,
      }}>
      <CarouselContent className="gap-2 pt-16 pb-16">
        {COMMUNITIES.map(
          ({ age, imageSrc, imageAlt, tag, text, title }, index) => (
            <CarouselItem key={index} className={'basis-[389px]'}>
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
                  <img
                    src={imageSrc.src}
                    alt={imageAlt}
                    className="size-auto"
                  />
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
          )
        )}
      </CarouselContent>
    </Carousel>
  );
};
