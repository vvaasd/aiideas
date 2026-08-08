import type { IconName } from '@/types';

export const ANCHOR_IDS = {
  about: 'about',
  programms: 'programms',
  result: 'result',
  team: 'team',
  format: 'format',
  register: 'register',
} as const;

export const NAV_LINKS: { label: string; href: string }[] = [
  {
    label: 'О нас',
    href: '/#' + ANCHOR_IDS.about,
  },
  {
    label: 'Программа',
    href: '/#' + ANCHOR_IDS.programms,
  },
  {
    label: 'Результат',
    href: '/#' + ANCHOR_IDS.result,
  },
  {
    label: 'Преподаватели',
    href: '/#' + ANCHOR_IDS.team,
  },
  {
    label: 'Формат',
    href: '/#' + ANCHOR_IDS.format,
  },
];

export const SOCIALS: { label: string; href: string; icon: IconName }[] = [
  {
    label: 'Группа Вконтакте Ladder Enjoyers',
    href: 'https://vk.com/ladder_enjoyers',
    icon: 'vk',
  },
  {
    label: 'Телеграм канал Ladder Enjoyers',
    href: 'https://t.me/ladder_enjoyers',
    icon: 'tg',
  },
];

export const CONTACTS: { label: string; href: string }[] = [
  {
    label: 'Никита Назаров',
    href: 'https://t.me/bugs_are_unavoidable',
  },
  {
    label: 't.me/ladder_enjoyers',
    href: 'https://t.me/ladder_enjoyers',
  },
  {
    label: 'vk.com/ladder_enjoyers',
    href: 'https://vk.com/ladder_enjoyers',
  },
];

export const PARTNERS: { label: string; href: string; icon: IconName }[] = [
  {
    label: 'росмолодежь',
    href: 'https://fadm.gov.ru/',
    icon: 'rosmolodej',
  },
  {
    label: 'Сибирский федеральный университет (СФУ)',
    href: 'https://www.sfu-kras.ru/',
    icon: 'sfu',
  },
  {
    label: 'Ladder Enjoyers (Ладдер Энджоерс)',
    href: 'https://fadm.gov.ru/',
    icon: 'ladderenjoyers',
  },
  {
    label: 'ИИ-идеи будущего',
    href: '/',
    icon: 'logo',
  },
];
