import type { Range } from '@/types';

export type Member = {
  name: string;
  position: string;
  items: { title: string; text: React.ReactNode }[];
  photo: ImageMetadata;
};

export type MemberIndex = Range<0, 4>;
