import type { Member } from './team.types';
import { IMAGES } from '@/const';

export const MEMBERS: [Member, Member, Member, Member] = [
  {
    index: 0,
    name: 'Никита Назаров',
    position: 'Руководитель проекта',
    photo: IMAGES['teamNikita-nazarov'],
    about: {
      hobby: (
        <>
          Разрабатываю IT-продукты и&nbsp;обучаю студентов и&nbsp;школьников
          программированию и&nbsp;созданию проектов
        </>
      ),
      ai: ['ChatGPT 5.2', 'Kling AI'],
      slogan: (
        <>
          Надеюсь, что наши интенсивы дадут не&nbsp;только какие-то знания, но
          и&nbsp;объединят инициативных ребят в&nbsp;сообщество, в&nbsp;котором
          будут появляться новые идеи, а&nbsp;ребята будут становиться
          специалистами, помогая друг другу
        </>
      ),
    },
  },
  {
    index: 1,
    name: 'Илья Гурбатов',
    position: 'sdasdad',
    photo: IMAGES['teamIlya-gurbatov'],
    about: {
      hobby: (
        <>
          Участвую в&nbsp;спортивном программировании, люблю создавать контент
          при помощи AI, а&nbsp;также участвовать в&nbsp;хакатонах
        </>
      ),
      ai: ['Perplexity', 'NanoBanana'],
      slogan: (
        <>
          Каждый день ты&nbsp;можешь использовать нейросеть для своих базовых
          потребностей, но&nbsp;знаешь&nbsp;ли ты, насколько велики твои
          возможности?
        </>
      ),
    },
  },
  {
    index: 2,
    name: 'Павел Кудашкин',
    position: 'asddsada',
    photo: IMAGES['teamPavel-kudashkin'],
    about: {
      hobby: (
        <>
          Я&nbsp;оператор&#8209;монтажёр, занимаюсь вайб&#8209;сопровождением
          участников
        </>
      ),
      ai: ['DeepSeek', 'Suno AI', 'Nano Banano'],
      slogan: (
        <>
          Хочу, чтобы за&nbsp;этот проект все набрались опыта в&nbsp;сфере своей
          деятельности и&nbsp;в&nbsp;будущем могли показывать крутые результаты
        </>
      ),
    },
  },
  {
    index: 3,
    name: 'Лев Михель',
    position: 'asdasd',
    photo: IMAGES['teamLev-mihel'],
    about: {
      hobby: (
        <>
          Занимаюсь своим стартапом, ищу работу, учу&nbsp;школьников писать
          backend
        </>
      ),
      ai: ['Gemini', 'Qweb', 'claude code'],
      slogan: (
        <>
          Нейронки&nbsp;— это сильный и&nbsp;полезный инструмент, благодаря
          которому можно воплощать в&nbsp;жизнь все свои амбиции за&nbsp;очень
          короткое время. Мы&nbsp;хотим научить вас правильно
          их&nbsp;использовать, чтобы вы&nbsp;могли делать свои проекты быстрее,
          не&nbsp;теряя в&nbsp;качестве.
        </>
      ),
    },
  },
];

export const ABOUT_TITLES = [
  'Твои любимые хобби',
  'Любимые ИИ',
  'Мотивационное слово участникам',
] as const;
