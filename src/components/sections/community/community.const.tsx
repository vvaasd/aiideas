import { IMAGES } from '@/const';
import type { ImageMetadata } from 'astro';

export const COMMUNITIES: {
  title: React.ReactNode;
  text: React.ReactNode;
  age: string;
  tag: string;
  imageSrc: ImageMetadata;
  imageAlt: string;
}[] = [
  {
    title: 'School time',
    text: 'Школьники, которым важно учиться эффективнее',
    age: '14-18 лет',
    tag: 'Для школьников',
    imageSrc: IMAGES['communityCommunity-girl'],
    imageAlt: 'Девушка, сгенерированная ИИ',
  },
  {
    title: 'School time',
    text: 'Школьники, которым важно учиться эффективнее эффективнее эффективнее',
    age: '14-18 лет',
    tag: 'Для школьников',
    imageSrc: IMAGES['communityCommunity-girl'],
    imageAlt: 'Девушка, сгенерированная ИИ',
  },
  {
    title: 'School time',
    text: 'Школьники, которым важно учиться эффективнее',
    age: '14-18 лет',
    tag: 'Для школьников',
    imageSrc: IMAGES['communityCommunity-girl'],
    imageAlt: 'Девушка, сгенерированная ИИ',
  },
  {
    title: 'School time',
    text: 'Школьники. ',
    age: '14-18 лет',
    tag: 'Для школьников',
    imageSrc: IMAGES['communityCommunity-girl'],
    imageAlt: 'Девушка, сгенерированная ИИ',
  },
  {
    title: 'School time',
    text: 'Школьники, которым важно учиться эффективнее',
    age: '14-18 лет',
    tag: 'Для школьников',
    imageSrc: IMAGES['communityCommunity-girl'],
    imageAlt: 'Девушка, сгенерированная ИИ',
  },
];
