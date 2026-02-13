// import styles from './themeSwitcher.module.css';
import { Moon, Sun } from 'lucide-react';
import { Switch } from '../ui';
import { useEffect, useState } from 'react';
import { cn, getThemePreference } from '@/lib';

type ThemeSwitcherProps = React.HTMLAttributes<HTMLDivElement>;

export const ThemeSwitcher = ({ className, ...props }: ThemeSwitcherProps) => {
  const [checked, setChecked] = useState<boolean>(false);

  useEffect(() => {
    const isDark = getThemePreference() === 'dark';
    changeTheme(isDark);

    const observer = new MutationObserver(() => {
      const isDark = document.documentElement.classList.contains('dark');
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const changeTheme = (isDark: boolean) => {
    document.documentElement.classList[isDark ? 'add' : 'remove']('dark');
    setChecked(isDark);
  };

  return (
    <div className={cn(className, 'flex items-center space-x-3')} {...props}>
      <Sun className="size-4" />
      <Switch
        checked={checked}
        onCheckedChange={changeTheme}
        aria-label="Сменить тему"
      />
      <Moon className="size-4" />
    </div>
  );
};
