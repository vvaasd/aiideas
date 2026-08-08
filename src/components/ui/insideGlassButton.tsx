import { Icon } from '@/components/icon';
import { cn } from '@/lib';
import type { IconName } from '@/types';

export const InsideGlassButton = ({
  children,
  icon,
  className,
}: React.ComponentProps<'div'> & { icon: IconName }) => {
  return (
    <div
      className={cn(
        'relative inset-0 flex items-center justify-between gap-4 rounded-full py-1 pr-1 pl-4 transition-colors',
        className
      )}>
      <span className="relative">{children}</span>
      <div className="relative flex size-10 items-center justify-center">
        <Icon name={icon} />
      </div>
      <div
        className="pointer-events-none absolute inset-0 rounded-full p-px"
        style={{
          background: `
            linear-gradient(145deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 50%),
            linear-gradient(-30deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 40%)
          `,
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'xor',
        }}
      />
    </div>
  );
};
