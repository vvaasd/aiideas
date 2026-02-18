import type { Member } from './team.types';
import { IMAGES } from '@/const';

export const MEMBERS: [Member, Member, Member, Member] = [
  {
    index: 0,
    name: 'Никита Назаров',
    position: 'Руководитель проекта',
    photo: IMAGES['teamNikita-nazarov'],
    items: Array.from({ length: 3 }).map(() => ({
      title: 'Lorem ipsum venenatis',
      text: 'Lorem ipsum dolor sit amet consectetur',
    })),
  },
  {
    index: 1,
    name: 'Михаил Борисенко',
    position: 'sdasdad',
    photo: IMAGES['teamMihail-borisenko'],
    items: Array.from({ length: 3 }).map(() => ({
      title: 'Lorem ipsum venenatis',
      text: 'Lorem ipsum dolor sit amet consectetur',
    })),
  },
  {
    index: 2,
    name: 'Павел Кудашкин',
    position: 'asddsada',
    photo: IMAGES['teamPavel-kudashkin'],
    items: Array.from({ length: 3 }).map(() => ({
      title: 'Lorem ipsum venenatis',
      text: 'Lorem ipsum dolor sit amet consectetur',
    })),
  },
  {
    index: 3,
    name: 'Лев Михель',
    position: 'asdasd',
    photo: IMAGES['teamLev-mihel'],
    items: Array.from({ length: 3 }).map(() => ({
      title: 'Lorem ipsum venenatis',
      text: 'Lorem ipsum dolor sit amet consectetur',
    })),
  },
];
