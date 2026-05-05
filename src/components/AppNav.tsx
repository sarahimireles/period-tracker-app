'use client';

import { FlowerIcon, CalendarVineIcon, PlantHeartIcon, AnalyticsVineIcon, SettingsIcon, PlusIcon } from './icons';
import type { TabId } from '@/types';

interface NavTab {
  id:    TabId;
  label: string;
  Icon:  React.ComponentType<{ active?: boolean }>;
}

const TABS: NavTab[] = [
  { id: 'home',     label: 'Home',     Icon: FlowerIcon        },
  { id: 'calendar', label: 'Calendar', Icon: CalendarVineIcon  },
  { id: 'health',   label: 'Health',   Icon: PlantHeartIcon    },
  { id: 'stats',    label: 'Stats',    Icon: AnalyticsVineIcon },
  { id: 'settings', label: 'Settings', Icon: SettingsIcon      },
];

interface AppNavProps {
  variant:      'sidebar' | 'bottom';
  activeTab:    TabId;
  onTabChange:  (tab: TabId) => void;
  onLogSymptom: () => void;
  phase:        { accent: string };
}

export function AppNav({ variant, activeTab, onTabChange, onLogSymptom, phase }: AppNavProps) {
  if (variant === 'sidebar') {
    return (
      <nav
        aria-label="Main navigation"
        id="sidebar-nav"
        className="hidden lg:flex flex-col w-60 h-full shrink-0 py-6 px-4 gap-1 z-10"
        style={{ backgroundColor: phase.accent }}
      >
        <div className="px-3 pb-6 pt-2">
          <h1 className="font-serif text-xl text-white/90 italic">Bloom</h1>
          <p className="text-xs text-white/50 mt-0.5">Period Tracker</p>
        </div>

        <ul role="list" className="flex-1 flex flex-col gap-1">
          {TABS.map(tab => (
            <li key={tab.id}>
              <button
                aria-label={tab.label}
                aria-current={activeTab === tab.id ? 'page' : undefined}
                onClick={() => onTabChange(tab.id)}
                className={[
                  'w-full flex items-center gap-3 px-3 py-3 rounded-2xl text-sm font-semibold transition-colors duration-150',
                  activeTab === tab.id
                    ? 'bg-white/25 text-white'
                    : 'text-white/70 hover:bg-white/10 hover:text-white',
                ].join(' ')}
              >
                <tab.Icon active={activeTab === tab.id} />
                <span>{tab.label}</span>
              </button>
            </li>
          ))}
        </ul>

        <button
          aria-label="Log symptoms"
          onClick={onLogSymptom}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-2xl bg-white/20 border-2 border-white/30 text-white font-semibold text-sm hover:bg-white/30 transition-colors duration-150 mt-2"
        >
          <PlusIcon />
          <span>Log Symptoms</span>
        </button>
      </nav>
    );
  }

  return (
    <nav
      aria-label="Main navigation"
      className="lg:hidden absolute bottom-0 left-0 right-0 z-10 rounded-t-xl shadow-[var(--shadow-nav)]"
      style={{ backgroundColor: '#F5793B' }}
    >
      <ul role="list" className="flex items-center justify-between px-3 py-2">
        {TABS.map(tab => (
          <li key={tab.id}>
            <button
              aria-label={tab.label}
              aria-current={activeTab === tab.id ? 'page' : undefined}
              onClick={() => onTabChange(tab.id)}
              className={[
                'flex items-center justify-center p-2 rounded-xl transition-colors duration-150',
                activeTab === tab.id ? 'bg-white/25' : 'hover:bg-white/10',
              ].join(' ')}
            >
              <tab.Icon active={activeTab === tab.id} />
            </button>
          </li>
        ))}

        <li>
          <button
            aria-label="Log symptoms"
            onClick={onLogSymptom}
            className="w-11 h-11 rounded-full bg-white/25 border-2 border-white/40 flex items-center justify-center hover:bg-white/35 transition-colors duration-150"
          >
            <PlusIcon />
          </button>
        </li>
      </ul>
    </nav>
  );
}
