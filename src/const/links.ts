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
    href: '#' + ANCHOR_IDS.about,
  },
  {
    label: 'Программа',
    href: '#' + ANCHOR_IDS.programms,
  },
  {
    label: 'Результат',
    href: '#' + ANCHOR_IDS.result,
  },
  {
    label: 'Преподаватели',
    href: '#' + ANCHOR_IDS.team,
  },
  {
    label: 'Формат',
    href: '#' + ANCHOR_IDS.format,
  },
];
