import { ANCHOR_IDS } from '@/const';

export const PROGRAMMS: {
  type: string;
  name: string;
  description: string;
  href: string;
}[] = [
  {
    type: 'Интенсив',
    name: 'ТанкБаттл',
    description:
      'Танковая арена: геометрия движения, уклонение, выбор цели, прогнозирование урона',
    href: '#' + ANCHOR_IDS.register,
  },
  {
    type: 'Интенсив',
    name: 'СимуляторФермы',
    description:
      'Экономическая ферма с меняющимися условиями: прибыль, баланс, стратегия, оптимизация',
    href: '#' + ANCHOR_IDS.register,
  },
  {
    type: 'Интенсив',
    name: 'СнейкРаш',
    description: 'Змейка на квадратном поле: движение, сбор бонусов, алгоритмы',
    href: '#' + ANCHOR_IDS.register,
  },
  {
    type: 'Интенсив',
    name: 'Проектная деятельность с ИИ',
    description: 'Создание собственных проектов с использованием нейросетей',
    href: '#' + ANCHOR_IDS.register,
  },
];
