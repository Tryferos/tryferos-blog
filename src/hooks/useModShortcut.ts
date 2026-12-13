import { useEffect } from 'react';

export function useModShortcut(key: string, onTrigger: () => void) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isModPressed = event.metaKey || event.ctrlKey;
      const isShortcutKey = event.key.toLowerCase() === key;
      if (!isModPressed || !isShortcutKey) return;
      event.preventDefault();
      onTrigger();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [key, onTrigger]);
}
