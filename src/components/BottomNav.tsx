import { Home, MessageSquareText, FileText, CloudSun } from 'lucide-react';
import type { Language, ScreenId } from '../types';
import { UI_STRINGS } from '../i18n/strings';

interface BottomNavProps {
  activeScreen: ScreenId;
  language: Language;
  onSelect: (screen: ScreenId) => void;
}

const ITEMS: Array<{ id: ScreenId; icon: typeof Home; key: keyof typeof UI_STRINGS.nav }> = [
  { id: 'home', icon: Home, key: 'home' },
  { id: 'assistant', icon: MessageSquareText, key: 'assistant' },
  { id: 'schemes', icon: FileText, key: 'schemes' },
  { id: 'weather', icon: CloudSun, key: 'weather' },
];

export function BottomNav({ activeScreen, language, onSelect }: BottomNavProps) {
  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-earth-200 bg-white/95 backdrop-blur safe-pb"
    >
      <div className="mx-auto grid max-w-4xl grid-cols-4 gap-1 px-2 pt-1.5">
        {ITEMS.map(({ id, icon: Icon, key }) => {
          const isActive = activeScreen === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex min-h-[56px] flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-xs font-semibold transition ${
                isActive
                  ? 'bg-farm-50 text-farm-700 ring-1 ring-farm-200'
                  : 'text-earth-600 hover:bg-earth-50 hover:text-farm-700'
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span className="leading-tight">{UI_STRINGS.nav[key][language]}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
