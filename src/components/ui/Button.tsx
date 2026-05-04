import { forwardRef } from 'react';

type Variant = 'primary' | 'outline' | 'ghost' | 'pill-outline';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?:    'sm' | 'md' | 'lg';
}

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-white font-bold border-transparent hover:opacity-90 active:opacity-75',
  outline:
    'bg-white text-accent border-accent font-semibold hover:bg-[var(--phase-accent)]/10 active:opacity-75',
  ghost:
    'bg-transparent text-dark border-transparent hover:bg-black/5 active:opacity-75',
  'pill-outline':
    'bg-white text-accent border-accent font-semibold rounded-pill hover:bg-[var(--phase-accent)]/10 active:opacity-75',
};

const sizes: Record<string, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-6 py-3.5 text-base',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className = '', children, ...props }, ref) => (
    <button
      ref={ref}
      className={[
        'inline-flex items-center justify-center gap-1.5 border-[1.5px] rounded-card',
        'font-sans transition-opacity duration-150 cursor-pointer',
        'focus-visible:outline-2 focus-visible:outline-offset-2',
        variants[variant],
        sizes[size],
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </button>
  ),
);
Button.displayName = 'Button';
