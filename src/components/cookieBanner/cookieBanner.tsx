// import styles from './cookieBanner.module.css';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AnchorButton } from '../ui';
import { cn } from '@/lib';

export function CookieBanner() {
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasConsented = localStorage.getItem('cookie-consent');
    if (!hasConsented) {
      setIsMounted(true);

      const showTimer = setTimeout(() => {
        setIsVisible(true);
      }, 500);

      return () => clearTimeout(showTimer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'true');
    setIsVisible(false);
    setTimeout(() => {
      setIsMounted(false);
    }, 500);
  };

  if (!isMounted) return null;

  return (
    <div
      className={cn(
        'bg-background fixed right-0 bottom-0 left-0 z-50 border-t py-8 shadow-lg transition-opacity duration-500',
        isVisible ? 'opacity-100' : 'opacity-0'
      )}>
      <div className="max-desktop:max-w-[440px] max-desktop:px-4 mx-auto box-border flex max-w-[1440px] min-w-[320px] items-center justify-between gap-4 px-30">
        <p className="text-accent max-desktop:text-xs transition-colors">
          Мы используем файлы cookie и&nbsp;сервис Яндекс.Метрика для аналитики
          и&nbsp;улучшения работы сайта. Продолжая пользоваться сайтом,
          вы&nbsp;соглашаетесь с&nbsp;нашей{' '}
          <AnchorButton
            href="/policy"
            variant="link"
            size="sm"
            className="max-desktop:text-xs inline px-0 text-base whitespace-normal underline">
            Политикой обработки персональных данных
          </AnchorButton>
          .
        </p>
        <Button onClick={handleAccept} className="w-auto shrink-0 px-5 py-4">
          Понятно
        </Button>
      </div>
    </div>
  );
}
