// import styles from './memberPicker.module.css';
import type { Member } from '../team.types';
import { ABOUT_TITLES, MEMBERS } from '../team.const';
import { cn } from '@/lib';
import { useState } from 'react';
import { Icon } from '@/components';
import { MemberSlider } from '../memberSlider';

type MemberPickerProps = React.HTMLAttributes<HTMLDivElement> & {
  images: React.ImgHTMLAttributes<HTMLImageElement>[];
};

export const MemberPicker = ({
  className,
  images,
  ...props
}: MemberPickerProps) => {
  const [currentMember, setCurrentMember] = useState<Member>(MEMBERS[0]);

  const onSelect = (member: Member) => {
    setCurrentMember(member);
  };

  const newMembers = [currentMember];
  MEMBERS.forEach((member) => {
    if (member.name !== currentMember.name) {
      newMembers.push(member);
    }
  });

  const { about } = currentMember;

  return (
    <div className={cn('flex gap-8', className)} {...props}>
      <div
        key={currentMember.name}
        className={cn(
          'w-[400px] shrink-0',
          'animate-in fade-in slide-in-from-left-8 transition-opacity duration-700'
        )}>
        <h3 className="leading-sm text-4xl tracking-tight">
          {currentMember.name}
        </h3>
        <div className="leading-sm text-muted mt-4 text-2xl tracking-tight transition-colors">
          Организатор проекта
        </div>
        <ul className="mt-9 flex flex-col gap-10">
          {Array.from({ length: 3 }).map((_, index) => (
            <li key={index}>
              <div className="flex items-center gap-4">
                <Icon name="star" className="size-11" />
                <h4 className="leading-sm max-w-3/5 text-2xl tracking-tight">
                  {ABOUT_TITLES[index]}
                </h4>
              </div>
              {index !== 1 ? (
                <p className="leading-sm text-muted mt-4 tracking-tight text-balance transition-colors">
                  {index === 0 ? about.hobby : about.slogan}
                </p>
              ) : (
                <ul className="mt-4 list-disc">
                  {about.ai.map((item, index) => (
                    <li
                      key={index}
                      className="leading-sm text-muted ml-4 tracking-tight transition-colors">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
      <MemberSlider onSelect={onSelect} items={newMembers} images={images} />
    </div>
  );
};
