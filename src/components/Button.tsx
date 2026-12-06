import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

interface BaseProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showArrow?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
    href?: never;
  };

type ButtonAsLink = BaseProps & {
  to: string;
  href?: never;
};

type ButtonAsAnchor = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: never;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const variantClasses: Record<NonNullable<BaseProps['variant']>, string> = {
  primary:
    'bg-[#0E1014] text-[#F7F6F2] hover:bg-[#0047FF] border border-[#0E1014] hover:border-[#0047FF]',
  secondary:
    'bg-transparent text-[#0E1014] border border-[#C8C5BA] hover:border-[#0E1014] hover:bg-[#FDFCF9]',
  ghost:
    'bg-transparent text-[#0E1014] border-b border-[#0E1014] hover:text-[#0047FF] hover:border-[#0047FF] px-0!',
  dark:
    'bg-[#F7F6F2] text-[#0E1014] border border-[#F7F6F2] hover:bg-[#0047FF] hover:text-white hover:border-[#0047FF]',
};

const sizeClasses: Record<NonNullable<BaseProps['size']>, string> = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-sm',
};

export function Button({
  variant = 'primary',
  size = 'md',
  showArrow = false,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const base =
    'group inline-flex items-center justify-center gap-2 font-medium tracking-tight transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047FF] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const classes = `${base} ${variantClasses[variant]} ${
    variant === 'ghost' ? 'py-1.5 min-h-[36px]' : sizeClasses[size]
  } ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          size={15}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes}>
        {content}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    const { href, ...anchorProps } = props;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }

  const buttonProps = props as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
