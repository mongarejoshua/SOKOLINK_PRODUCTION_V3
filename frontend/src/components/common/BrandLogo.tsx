import { Link } from 'react-router-dom';
import { Logo } from '@/components/common/Logo';
import { routePaths } from '@/routes/routePaths';

interface BrandLogoProps {
  variant?: 'primary' | 'light' | 'dark' | 'symbol';
  className?: string;
  size?: 'navbar' | 'footer';
  onNavigate?: () => void;
  ariaLabel?: string;
}

export function BrandLogo({
  variant = 'primary',
  className,
  size = 'navbar',
  onNavigate,
  ariaLabel = 'SokoLink',
}: BrandLogoProps) {
  return (
    <Link
      to={routePaths.home}
      className={`brand-logo-link brand-logo-link--${size}${className ? ` ${className}` : ''}`}
      aria-label={ariaLabel}
      onClick={onNavigate}
    >
      <Logo variant={variant} alt="" />
    </Link>
  );
}
