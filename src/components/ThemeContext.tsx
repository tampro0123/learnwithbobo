import React, { createContext, useContext } from 'react';
import { APP_THEMES, AppTheme } from '../lib/themes';

const ThemeContext = createContext<AppTheme>(APP_THEMES[0]);

export function ThemeProvider({
  theme,
  children,
}: {
  theme: AppTheme;
  children: React.ReactNode;
}) {
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useAppTheme(): AppTheme {
  return useContext(ThemeContext);
}
