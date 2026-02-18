import type { Range } from '@/types';

export type Member = {
  index: number;
  name: string;
  position: string;
  items: { title: string; text: React.ReactNode }[];
  photo: ImageMetadata;
};

export type MemberIndex = Range<0, 4>;
