import { useEffect } from 'react';
import { useAppData } from '@/lib/AppDataContext';

export function ThemeApplier() {
  const { settings } = useAppData();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme);
  }, [settings.theme]);

  return null;
}
