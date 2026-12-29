import type { ImgHTMLAttributes } from 'react';
import logoDark from '@/assets/branding/logo-dark.svg';
import logoLight from '@/assets/branding/logo-light.svg';
import logo from '@/assets/branding/logo.svg';
import logoSymbol from '@/assets/branding/logo-symbol.svg';
import { brandingConfig } from '@/config/branding';

type LogoVariant = 'primary' | 'light' | 'dark' | 'symbol';

interface LogoProps extends Pick<
  ImgHTMLAttributes<HTMLImageElement>,
  'className'
> {
  variant?: LogoVariant;
  alt?: string;
}

export function Logo({ variant = 'primary', className, alt }: LogoProps) {
  const source = {
    primary: logo,
    light: logoLight,
    dark: logoDark,
    symbol: logoSymbol,
  }[variant];
  const accessibleName =
    alt ??
    (variant === 'symbol'
      ? `${brandingConfig.name} logo`
      : brandingConfig.name);

  return (
    <img
      className={`brand-logo brand-logo--${variant}${className ? ` ${className}` : ''}`}
      src={source}
      alt={accessibleName}
      width={variant === 'symbol' ? 48 : 232}
      height={48}
      decoding="async"
    />
  );
}
