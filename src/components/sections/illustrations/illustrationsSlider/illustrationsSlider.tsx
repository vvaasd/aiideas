// import styles from './illustrationsSlider.module.css';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  AnchorButton,
  InsideGlassButton,
} from '@/components/ui';
import { ANCHOR_IDS } from '@/const';

type IllustrationsSliderProps = {
  images: React.ImgHTMLAttributes<HTMLImageElement>[];
};

export const IllustrationsSlider = ({ images }: IllustrationsSliderProps) => {
  return (
    <Carousel
      opts={{
        align: 'start',
        dragFree: true,
      }}>
      <CarouselContent className="gap-2 py-16">
        {images.map((attributes, index) => (
          <CarouselItem key={index} className={'basis-[409px]'}>
            <div
              key={index}
              className="rounded-card shadow-widget relative w-[409px] overflow-hidden">
              <img {...attributes} alt="Иллюстрация" className="size-auto" />
              <AnchorButton
                variant={'glass'}
                href={'/#' + ANCHOR_IDS.programms}
                className="absolute bottom-8 left-8 p-0">
                <InsideGlassButton icon="arrow-right-masked">
                  Узнать больше
                </InsideGlassButton>
              </AnchorButton>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};
