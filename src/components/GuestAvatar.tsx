interface GuestAvatarProps {
  initials: string;
  bg: string;
  size?: 'sm' | 'md';
  variant?: 0 | 1 | 2 | 3;
}

export function GuestAvatar({
  initials,
  bg,
  size = 'md',
  variant = 0,
}: GuestAvatarProps) {
  const dims = size === 'sm' ? 'w-7 h-7' : 'w-9 h-9';

  const hairColors = ['#2C1A14', '#4A2B1D', '#1E1412', '#6E4229'];
  const skinTones = ['#E8B999', '#D69F7E', '#F0C7A8', '#B87A56'];
  const shirtTones = ['#3F5A6B', '#731C12', '#4D5C48', '#5E4238'];

  const hair = hairColors[variant % hairColors.length];
  const skin = skinTones[variant % skinTones.length];
  const shirt = shirtTones[variant % shirtTones.length];

  return (
    <span
      className={`${dims} relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#FDF8F2] shadow-xs`}
      style={{ backgroundColor: bg }}
      aria-label={initials}
    >
      <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
        <rect width="40" height="40" fill={bg} fillOpacity="0.22" />
        {/* Shoulders */}
        <path
          d="M7 40C8.5 31.5 13.5 27.5 20 27.5C26.5 27.5 31.5 31.5 33 40Z"
          fill={shirt}
        />
        {/* Neck */}
        <rect x="17.2" y="23.5" width="5.6" height="5" rx="2.5" fill={skin} />
        {/* Hair back for feminine silhouette variants */}
        {variant % 2 === 1 && (
          <path
            d="M11 19C11 11.5 15 8.5 20 8.5C25 8.5 29 11.5 29 19V28C27 29 25.5 27.5 25.5 25V20H14.5V25C14.5 27.5 13 29 11 28V19Z"
            fill={hair}
          />
        )}
        {/* Head */}
        <ellipse cx="20" cy="18" rx="6.6" ry="7.6" fill={skin} />
        {/* Hair top */}
        <path
          d="M13.2 16.5C13.5 11.5 16.4 9.5 20.2 9.5C24.2 9.5 26.8 11.8 26.8 16.2C25 14.2 22.8 13.4 20 13.5C17.2 13.6 15 14.6 13.2 16.5Z"
          fill={hair}
        />
        {/* Subtle smile */}
        <path
          d="M17.8 20.8C18.6 21.7 21.4 21.7 22.2 20.8"
          stroke="#6A3E2E"
          strokeWidth="1.1"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </span>
  );
}
