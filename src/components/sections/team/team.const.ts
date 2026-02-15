import type { Member } from './team.types';
import { IMAGES } from '@/const';

export const MEMBERS: [Member, Member, Member, Member] = [
  {
    name: 'Никита Назаров',
    position: 'Руководитель проекта',
    photo: IMAGES['teamNikita-nazarov'],
    items: Array.from({ length: 3 }).map(() => ({
      title: 'Lorem ipsum venenatis',
      text: 'Lorem ipsum dolor sit amet consectetur',
    })),
  },
  {
    name: 'Михаил Борисенко',
    position: 'sdasdad',
    photo: IMAGES['teamMihail-borisenko'],
    items: Array.from({ length: 3 }).map(() => ({
      title: 'Lorem ipsum venenatis',
      text: 'Lorem ipsum dolor sit amet consectetur',
    })),
  },
  {
    name: 'Павел Кудашкин',
    position: 'asddsada',
    photo: IMAGES['teamPavel-kudashkin'],
    items: Array.from({ length: 3 }).map(() => ({
      title: 'Lorem ipsum venenatis',
      text: 'Lorem ipsum dolor sit amet consectetur',
    })),
  },
  {
    name: 'Лев Михель',
    position: 'asdasd',
    photo: IMAGES['teamLev-mihel'],
    items: Array.from({ length: 3 }).map(() => ({
      title: 'Lorem ipsum venenatis',
      text: 'Lorem ipsum dolor sit amet consectetur',
    })),
  },
];
