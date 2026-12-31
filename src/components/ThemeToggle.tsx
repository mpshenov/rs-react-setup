import { useTheme } from '../context/ThemeContext';
import type { Theme } from '../types/types';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <select
      aria-label="Theme"
      value={theme}
      onChange={(event) => setTheme(event.target.value as Theme)}
    >
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  );
}
