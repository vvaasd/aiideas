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
    <div
      className={cn(
        'flex gap-8',
        'max-desktop:flex-col max-desktop:gap-6',
        className
      )}
      {...props}>
      <div
        key={currentMember.name}
        className={cn(
          'animate-in fade-in slide-in-from-left-8 transition-opacity duration-700',
          'w-[400px] shrink-0',
          'max-desktop:w-full max-desktop:px-4'
        )}>
        <h3
          className={cn(
            'leading-sm text-4xl tracking-tight',
            'max-desktop:text-2xl'
          )}>
          {currentMember.name}
        </h3>
        <div className="leading-sm text-muted max-desktop:text-sm max-desktop:mt-2 mt-4 text-2xl tracking-tight transition-colors">
          Организатор проекта
        </div>
        <ul className="max-desktop:gap-4 max-desktop:mt-4 mt-9 flex flex-col gap-10">
          {Array.from({ length: 3 }).map((_, index) => (
            <li key={index}>
              <div className="max-desktop:gap-2 flex items-center gap-4">
                <Icon name="star" className="max-desktop:size-7 size-11" />
                <h4 className="leading-sm max-desktop:text-sm desktop:max-w-3/5 text-2xl tracking-tight">
                  {ABOUT_TITLES[index]}
                </h4>
              </div>
              {index !== 1 ? (
                <p className="leading-sm text-muted max-desktop:mt-2 max-desktop:text-xs mt-4 tracking-tight text-balance transition-colors">
                  {index === 0 ? about.hobby : about.slogan}
                </p>
              ) : (
                <ul className="max-desktop:mt-2 mt-4 list-disc">
                  {about.ai.map((item, index) => (
                    <li
                      key={index}
                      className="leading-sm text-muted max-desktop:text-xs ml-4 tracking-tight transition-colors">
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
