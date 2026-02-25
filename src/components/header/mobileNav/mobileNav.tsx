import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
} from '@/components/ui';
import { NAV_LINKS } from '@/const';
import { MenuIcon } from 'lucide-react';

export const MobileNav = () => {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger className="size-6 rounded-lg">
        <MenuIcon className="text-foreground transition-colors" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        onCloseAutoFocus={(event) => event.preventDefault()}
        className="shadow-widget mt-4 min-w-[min(var(--mobile),calc(100dvw-48px))] rounded-2xl border-none"
        align="end">
        <DropdownMenuGroup>
          {NAV_LINKS.map(({ href, label }) => (
            <DropdownMenuItem asChild key={label} className="p-4">
              <a href={href} className="font-second text-foreground! text-base">
                {label}
              </a>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
