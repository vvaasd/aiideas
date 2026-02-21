import type { Range } from '@/types';

export type Member = {
  index: number;
  name: string;
  position: string;
  photo: ImageMetadata;
  about: {
    hobby: React.ReactNode;
    ai: string[];
    slogan: React.ReactNode;
  };
};

export type MemberIndex = Range<0, 4>;
