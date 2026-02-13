// import styles from './illustrationsSlider.module.css';
import { ILLUSTRATIONS } from './illustrationsSlider.const';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  AnchorButton,
  InsideGlassButton,
} from '@/components/ui';
import { ANCHOR_IDS } from '@/const';

export const IllustrationsSlider = () => {
  return (
    <Carousel
      opts={{
        align: 'start',
        dragFree: true,
      }}>
      <CarouselContent className="gap-2 py-16">
        {ILLUSTRATIONS.map((imageSrc, index) => (
          <CarouselItem key={index} className={'basis-[409px]'}>
            <li
              key={index}
              className="rounded-card shadow-widget relative w-[409px] overflow-hidden">
              <img
                src={imageSrc.src}
                alt={'Иллюстрация'}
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
            </li>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};
