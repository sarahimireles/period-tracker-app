'use client';

import { FlowerIcon, CalendarVineIcon, PlantHeartIcon, AnalyticsVineIcon, SettingsIcon, PlusIcon } from './icons';
import type { TabId } from '@/types';

interface NavTab {
  id:    TabId;
  label: string;
  Icon:  React.ComponentType<{ active?: boolean }>;
}

const TABS: NavTab[] = [
  { id: 'home',     label: 'Home',     Icon: FlowerIcon          },
  { id: 'calendar', label: 'Calendar', Icon: CalendarVineIcon    },
  { id: 'health',   label: 'Health',   Icon: PlantHeartIcon      },
  { id: 'stats',    label: 'Stats',    Icon: AnalyticsVineIcon   },
  { id: 'settings', label: 'Settings', Icon: SettingsIcon        },
];

interface BottomNavProps {
  activeTab:    TabId;
  onTabChange:  (tab: TabId) => void;
  onLogSymptom: () => void;
}

export function BottomNav({ activeTab, onTabChange, onLogSymptom }: BottomNavProps) {
  return (
    <nav
      aria-label="Main navigation"
      className="absolute bottom-0 left-0 right-0 z-10 rounded-t-xl shadow-[var(--shadow-nav)]"
      style={{ backgroundColor: '#F5793B' }}
    >
      <ul
        role="list"
        className="flex items-center justify-between px-3 py-2"
      >
        {TABS.map(tab => (
          <li key={tab.id}>
            <button
              aria-label={tab.label}
              aria-current={activeTab === tab.id ? 'page' : undefined}
              onClick={() => onTabChange(tab.id)}
              className={[
                'flex items-center justify-center p-2 rounded-xl transition-colors duration-150',
                activeTab === tab.id
                  ? 'bg-white/25'
                  : 'hover:bg-white/10',
              ].join(' ')}
            >
              <tab.Icon active={activeTab === tab.id} />
            </button>
          </li>
        ))}

        {/* Log Symptom FAB */}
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
