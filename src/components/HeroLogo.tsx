import React from 'react';

interface HeroMarkProps {
  className?: string;
}

/**
 * Crisp geometric HeroUI logo mark matching the iconic double-parallelogram H glyph
 */
export const HeroMark: React.FC<HeroMarkProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M5.5 7.4C5.5 6.56 5.98 5.79 6.74 5.42L12.1 2.82C13.06 2.35 14.18 3.05 14.18 4.12V13.6C14.18 14.44 13.7 15.21 12.94 15.58L7.58 18.18C6.62 18.65 5.5 17.95 5.5 16.88V7.4Z"
      fill="currentColor"
    />
    <path
      d="M13.82 14.4C13.82 13.56 14.3 12.79 15.06 12.42L20.42 9.82C21.38 9.35 22.5 10.05 22.5 11.12V20.6C22.5 21.44 22.02 22.21 21.26 22.58L15.9 25.18C14.94 25.65 13.82 24.95 13.82 23.88V14.4Z"
      fill="currentColor"
    />
  </svg>
);

export const HeroWordmark: React.FC<{ size?: 'sm' | 'lg'; badge?: string }> = ({
  size = 'sm',
  badge,
}) => {
  if (size === 'lg') {
    return (
      <div className="flex items-center gap-2.5 select-none">
        <HeroMark className="w-8 h-8 text-[var(--foreground)]" />
        <span className="text-[36px] font-bold tracking-[-0.04em] leading-none text-[var(--foreground)]">
          hero
        </span>
        {badge && (
          <span className="ml-0.5 inline-flex items-center rounded-full bg-[var(--foreground)] px-2.5 py-0.5 text-[11px] font-semibold tracking-tight text-[var(--background)]">
            {badge}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5 select-none">
      <HeroMark className="w-[18px] h-[18px] text-[var(--foreground)]" />
      <span className="text-[19px] font-bold tracking-[-0.035em] leading-none text-[var(--foreground)]">
        hero
      </span>
    </div>
  );
};
