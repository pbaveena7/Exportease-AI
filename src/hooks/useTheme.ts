import { useUiStore } from '@/stores/uiStore';

export function useTheme() {
  const { theme, toggleTheme } = useUiStore();
  return {
    theme,
    isDark: theme === 'dark',
    toggleTheme,
  };
}
