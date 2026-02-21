import { IMAGES } from '@/const';
import type { ImageMetadata } from 'astro';

export const COMMUNITIES: {
  title: string;
  text: React.ReactNode;
  age: string;
  tag: string;
  image: ImageMetadata;
}[] = [
  {
    title: 'Школьники 8-11 класс',
    text: 'которые хотят научиться использовать нейросети',
    age: '14-18 лет',
    tag: 'Для школьников',
    image: IMAGES.communityPupils,
  },
  {
    title: 'Студенты колледжей',
    text: 'которые хотят научиться программировать с ИИ',
    age: '15-19 лет',
    tag: 'Для студентов СПО',
    image: IMAGES['communityColege-students'],
  },
  {
    title: 'Студенты ВУЗов',
    text: 'которые хотят делать инновационные проекты',
    age: '17-25 лет',
    tag: 'Для студентов ВУЗов',
    image: IMAGES['communityStudents'],
  },
];
