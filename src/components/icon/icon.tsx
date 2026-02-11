import {
  AgroIcon,
  BiofuelIcon,
  BlockItemIcon,
  BrainIcon,
  BriefcaseIcon,
  CheckIcon,
  CommunityIcon,
  FoodIcon,
  GrowthIcon,
  HeroIcon,
  IfbibtIcon,
  ListItemIcon,
  McIfbibtIcon,
  MedicineIcon,
  MentorshipIcon,
  PharmaIcon,
  PlusIcon,
  RosmolodejIcon,
  SfuIcon,
  TrophyCupIcon,
  OneIcon,
  TwoIcon,
  IfbibtColoredIcon,
  RosmolodejColoredIcon,
  SfuColoredIcon,
  BgCheckFilledIcon,
  BgCheckOutlinedIcon,
  BgMailIcon,
  BgPanel1Icon,
  BgPanel2Icon,
  BgPanel1ForegroundIcon,
} from '@/assets/svg';
import { cn } from '@/lib';

const ICONS = {
  // Направления
  agro: AgroIcon,
  biofuel: BiofuelIcon,
  food: FoodIcon,
  medicine: MedicineIcon,
  pharma: PharmaIcon,

  // Возможности
  brain: BrainIcon,
  briefcase: BriefcaseIcon,
  community: CommunityIcon,
  growth: GrowthIcon,
  mentorship: MentorshipIcon,
  trophy: TrophyCupIcon,

  // Партнёры
  ifbibt: IfbibtIcon,
  mcIfbibt: McIfbibtIcon,
  rosmolodej: RosmolodejIcon,
  sfu: SfuIcon,
  ifbibtColored: IfbibtColoredIcon,
  rosmolodejColored: RosmolodejColoredIcon,
  sfuColored: SfuColoredIcon,

  // Общие
  blockItem: BlockItemIcon,
  check: CheckIcon,
  hero: HeroIcon,
  listItem: ListItemIcon,
  plus: PlusIcon,

  // Цифры
  one: OneIcon,
  two: TwoIcon,

  // Фоновые элементы
  bgCheckFilled: BgCheckFilledIcon,
  bgCheckOutlined: BgCheckOutlinedIcon,
  bgMail: BgMailIcon,
  bgPanel1: BgPanel1Icon,
  bgPanel1Froeground: BgPanel1ForegroundIcon,
  bgPanel2: BgPanel2Icon,
} as const;

export type IconName = keyof typeof ICONS;

interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: IconName;
}

export const Icon = ({ name, className, ...props }: IconProps) => {
  const SvgComponent = ICONS[name];

  return SvgComponent ? (
    <SvgComponent className={cn('h-auto w-auto', className)} {...props} />
  ) : null;
};
