import type { AnchorHTMLAttributes, ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';

type BaseProps = {
  variant?: 'primary' | 'secondary';
  children: ReactNode;
  className?: string;
};

type LinkProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a';
  };

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
  };

export type ActionButtonProps = LinkProps | NativeButtonProps;

function handlePointerLight(event: MouseEvent<HTMLElement>) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  el.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

export function ActionButton(props: ActionButtonProps) {
  const { variant = 'primary', children, className = '', ...rest } = props;

  const variantClasses =
    variant === 'primary'
      ? 'btn-cinematic-primary bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)] shadow-sm'
      : 'btn-cinematic-secondary border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:text-[var(--accent-primary)]';

  const baseClasses = `group inline-flex items-center justify-center gap-2.5 rounded-lg px-5 py-3 text-sm font-semibold cursor-pointer disabled:pointer-events-none disabled:opacity-50 ${variantClasses} ${className}`.trim();

  if (props.as === 'a') {
    const { as: _as, onMouseMove, ...anchorProps } = rest as LinkProps;
    return (
      <a
        {...anchorProps}
        onMouseMove={(e) => {
          handlePointerLight(e);
          onMouseMove?.(e);
        }}
        className={baseClasses}
      >
        <span className="relative z-[3] inline-flex items-center justify-center gap-2.5">
          {children}
        </span>
      </a>
    );
  }

  const { as: _as, type = 'button', onMouseMove, ...buttonProps } = rest as NativeButtonProps;
  return (
    <button
      type={type}
      {...buttonProps}
      onMouseMove={(e) => {
        handlePointerLight(e);
        onMouseMove?.(e);
      }}
      className={baseClasses}
    >
      <span className="relative z-[3] inline-flex items-center justify-center gap-2.5">
        {children}
      </span>
    </button>
  );
}
