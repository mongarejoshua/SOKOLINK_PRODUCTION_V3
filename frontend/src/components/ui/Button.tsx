import type { ButtonHTMLAttributes, ReactNode, MouseEvent } from 'react';

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'success'
  | 'danger'
  | 'warning'
  | 'link';

interface ButtonBaseProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'aria-label'
> {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  loadingLabel?: string;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

export type ButtonProps = ButtonBaseProps &
  (
    | { iconOnly: true; children?: ReactNode; 'aria-label': string }
    | { iconOnly?: false; children: ReactNode; 'aria-label'?: string }
  );

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  outline: 'btn-outline-secondary',
  success: 'btn-success',
  danger: 'btn-danger',
  warning: 'btn-warning',
  link: 'btn-link',
};

const sizeClasses = {
  sm: 'btn-sm',
  md: '',
  lg: 'btn-lg',
};

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  loadingLabel = 'Loading',
  leadingIcon,
  trailingIcon,
  iconOnly = false,
  type = 'button',
  className = '',
  onClick,
  children,
  'aria-label': accessibleLabel,
  ...props
}: ButtonProps) {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (isLoading || props.disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  }

  return (
    <button
      {...props}
      type={type}
      disabled={isLoading || props.disabled}
      aria-busy={isLoading || undefined}
      aria-label={isLoading && iconOnly ? loadingLabel : accessibleLabel}
      onClick={handleClick}
      className={[
        'btn',
        variantClasses[variant],
        sizeClasses[size],
        iconOnly ? 'icon-button' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {isLoading ? (
        <>
          <span
            className="spinner-border spinner-border-sm"
            aria-hidden="true"
          />
          <span className={iconOnly ? 'visually-hidden' : 'ms-2'}>
            {loadingLabel}
          </span>
        </>
      ) : iconOnly ? (
        <span aria-hidden="true">
          {children ?? leadingIcon ?? trailingIcon}
        </span>
      ) : (
        <>
          {leadingIcon && <span aria-hidden="true">{leadingIcon}</span>}
          {children}
          {trailingIcon && <span aria-hidden="true">{trailingIcon}</span>}
        </>
      )}
    </button>
  );
}
