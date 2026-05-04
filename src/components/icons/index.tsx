interface IconProps { active?: boolean; }

export function FlowerIcon({ active = false }: IconProps) {
  const op = active ? 1 : 0.7;
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      {[0, 72, 144, 216, 288].map(a => (
        <ellipse key={a} cx="15" cy="9" rx="3.2" ry="5.2"
          fill="white" fillOpacity={op}
          transform={`rotate(${a} 15 15)`} />
      ))}
      <circle cx="15" cy="15" r="3.6" fill="#FCCA59" />
      <circle cx="15" cy="12" r="0.8" fill="#F5793B" />
      <circle cx="13" cy="13" r="0.7" fill="#F5793B" />
      <circle cx="17" cy="13" r="0.7" fill="#F5793B" />
    </svg>
  );
}

export function CalendarVineIcon({ active = false }: IconProps) {
  const op = active ? 1 : 0.7;
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <rect x="2" y="6" width="18" height="16" rx="3" fill="white" fillOpacity={op} />
      <rect x="6"    y="3.5" width="2.2" height="5" rx="1.1" fill="white" fillOpacity={op} />
      <rect x="13.8" y="3.5" width="2.2" height="5" rx="1.1" fill="white" fillOpacity={op} />
      {[[5.5, 11], [9.5, 11], [13.5, 11], [5.5, 14.5], [9.5, 14.5], [13.5, 14.5], [5.5, 18], [9.5, 18]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="2.5" height="2.5" rx="0.7" fill="rgba(180,80,60,0.25)" />
      ))}
      <path d="M21 8 C24 10 23.5 15 22.5 17.5 C21.5 20 24 22.5 23 26" stroke="#3d6b30" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M23 11 C25.5 8.5 28 9.5 27 12 C25.8 14 23 13.2 23 11Z" fill="#4a7a3a" />
      <path d="M22 18.5 C20 16.5 21 14 23 15.5 C24 17 23 20 22 18.5Z" fill="#5a8a48" />
      <circle cx="23" cy="26" r="1.5" fill="#3d6b30" />
    </svg>
  );
}

export function PlantHeartIcon({ active = false }: IconProps) {
  const op = active ? 1 : 0.7;
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <path d="M15 26 C15 26 3 18.5 3 11 C3 7.5 5.8 5 9 5 C11.2 5 13.2 6.2 15 8.5 C15 8.5 16 7 17.5 6"
        stroke="white" strokeOpacity={op} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M3 11 C3 11 3 7 6 5.5" stroke="white" strokeOpacity={op} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M15 9 C13 11 10.5 13 11 16 C12.5 17.5 15 15 15 9Z"
        stroke="white" strokeOpacity={op} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M15 9 C17 7 22 6 23 9 C22.5 13 17.5 13 15 9Z"
        stroke="white" strokeOpacity={op} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M15 9 C15 12 14.5 16 15 20" stroke="white" strokeOpacity={op} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M23 9 C26 9.5 27 13 25 17 C22.5 21 18.5 24 15 26"
        stroke="white" strokeOpacity={op} strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function AnalyticsVineIcon({ active = false }: IconProps) {
  const op = active ? 1 : 0.7;
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <line x1="3" y1="25" x2="27" y2="25" stroke="white" strokeOpacity={op} strokeWidth="2.2" strokeLinecap="round" />
      <polyline points="4,23 9,17 14,20 19,11 25,6" stroke="white" strokeOpacity={op} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="22,5 25,6 24,9" stroke="white" strokeOpacity={op} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9"  cy="17" r="2" fill="white" fillOpacity={op} />
      <circle cx="14" cy="20" r="2" fill="white" fillOpacity={op} />
      <circle cx="19" cy="11" r="2" fill="white" fillOpacity={op} />
      <path d="M5 21 C3.5 19 4 17 6 18 C6.8 19.5 5.8 21.5 5 21Z" fill="#6aaa50" opacity="0.9" />
    </svg>
  );
}

export function SettingsIcon({ active = false }: IconProps) {
  const op = active ? 1 : 0.7;
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <circle cx="15" cy="15" r="3.5" stroke="white" strokeOpacity={op} strokeWidth="2" />
      <path d="M15 3 L15 7 M15 23 L15 27 M3 15 L7 15 M23 15 L27 15 M6.22 6.22 L9.05 9.05 M20.95 20.95 L23.78 23.78 M23.78 6.22 L20.95 9.05 M9.05 20.95 L6.22 23.78"
        stroke="white" strokeOpacity={op} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function PlusIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <line x1="11" y1="4" x2="11" y2="18" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="4"  y1="11" x2="18" y2="11" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function ChevronLeftIcon({ className = '' }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M13 4 L7 10 L13 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronRightIcon({ className = '' }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M7 4 L13 10 L7 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
