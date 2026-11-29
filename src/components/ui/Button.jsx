import { forwardRef } from 'react';
import Icon from './Icon';

/**
 * Shared button (Design System v2 §3.4).
 *
 * Visual-only restyle of the pre-v2 Button: pill shape, Inter, 48px primary
 * actions. Props, variants and behaviour are unchanged so Shop/PDP/Cart/
 * Checkout/Account keep their flows. `light` is the white-on-dark variant used
 * by the hero, promo and newsletter bands; `primary` stays as a solid alias.
 */
const Button = forwardRef(function Button({
  variant = 'solid',
  size = 'md',
  className = '',
  children,
  rightIcon,
  leftIcon,
  href,
  disabled,
  ...props
}, ref) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-sans font-semibold tracking-[0.01em] rounded-pill transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2';

  const variants = {
    primary:
      'bg-ink text-paper border border-ink hover:bg-paper hover:text-ink disabled:bg-stone disabled:border-stone disabled:text-paper disabled:cursor-not-allowed',
    solid:
      'bg-ink text-paper border border-ink hover:bg-paper hover:text-ink disabled:bg-stone disabled:border-stone disabled:cursor-not-allowed',
    light:
      'bg-paper text-ink border border-paper hover:bg-ink hover:text-paper on-dark disabled:opacity-50 disabled:cursor-not-allowed',
    outline:
      'border border-ink bg-transparent text-ink hover:bg-ink hover:text-paper disabled:border-stone disabled:text-stone disabled:cursor-not-allowed',
    link:
      'bg-transparent text-ink hover:text-graphite px-0 rounded-none focus-visible:outline-ink',
  };

  const sizes = {
    sm: 'h-9 px-4 text-[13px]',
    md: 'h-12 px-8 text-[14px]',
    lg: 'h-12 px-8 text-[14px]',
    full: 'w-full h-12 px-8 text-[14px]',
  };

  const Component = href ? 'a' : 'button';
  const isLink = variant === 'link';

  return (
    <Component
      ref={ref}
      href={href}
      disabled={disabled && !href}
      className={`${baseStyles} ${variants[variant] ?? variants.solid} ${sizes[size] ?? sizes.md} ${className}`.trim()}
      aria-disabled={disabled}
      {...props}
    >
      {leftIcon && <Icon name={leftIcon} size={16} />}
      {children}
      {rightIcon && <Icon name={rightIcon} size={16} />}
      {isLink && rightIcon === undefined && (
        <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
      )}
    </Component>
  );
});

Button.displayName = 'Button';

export default Button;
