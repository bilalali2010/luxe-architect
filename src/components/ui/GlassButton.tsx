import React from 'react';

interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'glass' | 'solid' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
  as?: 'button' | 'a';
  href?: string;
}

export const GlassButton: React.FC<GlassButtonProps> = ({
  variant = 'glass',
  size = 'md',
  children,
  icon,
  iconPosition = 'right',
  className = '',
  as = 'button',
  href,
  onClick,
  ...props
}) => {
  const sizeClasses = {
    sm: 'px-4 py-1.5 text-xs rounded-lg',
    md: 'px-6 py-2.5 text-sm rounded-xl',
    lg: 'px-8 py-3.5 text-base rounded-xl font-medium',
  }[size];

  const variantClasses = {
    glass: 'liquid-glass liquid-glass-interactive text-white font-medium hover:text-white',
    solid: 'bg-white text-black font-semibold hover:bg-gray-200 transition-colors shadow-lg shadow-white/5',
    outline: 'border border-white/20 bg-black/40 backdrop-blur-md text-white hover:border-white/40 hover:bg-white/10 transition-all',
  }[variant];

  const content = (
    <span className="flex items-center justify-center gap-2 tracking-wide whitespace-nowrap">
      {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="shrink-0 transition-transform group-hover:translate-x-0.5">{icon}</span>}
    </span>
  );

  const combinedClasses = `group inline-flex items-center justify-center cursor-pointer select-none active:scale-[0.98] transition-transform ${sizeClasses} ${variantClasses} ${className}`;

  if (as === 'a' && href) {
    return (
      <a href={href} className={combinedClasses} onClick={onClick as any}>
        {content}
      </a>
    );
  }

  return (
    <button className={combinedClasses} onClick={onClick} {...props}>
      {content}
    </button>
  );
};
