'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Button } from './ui/Button';

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // Force update the HTML class when theme changes
    const root = document.documentElement;
    const currentTheme = resolvedTheme || theme || 'light';
    
    // Remove all theme classes first
    root.classList.remove('dark', 'light');
    
    // Add the appropriate class
    if (currentTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.add('light');
    }
    
    // Force a reflow to ensure styles are applied
    void root.offsetHeight;
  }, [theme, resolvedTheme]);

  if (!mounted) {
    return (
      <Button
        variant="outline"
        size="sm"
        disabled
        aria-label="Toggle theme"
        className="min-w-[100px]"
      >
        ...
      </Button>
    );
  }

  const currentTheme = resolvedTheme || theme || 'light';

  const handleToggle = () => {
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Immediately update the HTML class before setTheme
    const root = document.documentElement;
    root.classList.remove('dark', 'light');
    
    if (newTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.add('light');
    }
    
    // Then update the theme in next-themes
    setTheme(newTheme);
    
    // Force a reflow
    void root.offsetHeight;
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleToggle}
      aria-label="Toggle theme"
      className="min-w-[100px]"
    >
      {currentTheme === 'dark' ? '☀️ Light' : '🌙 Dark'}
    </Button>
  );
}

