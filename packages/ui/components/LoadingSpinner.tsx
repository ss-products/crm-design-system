const sizeClasses = {
  xs: 'h-3 w-3 border',
  sm: 'h-4 w-4 border-2',
  md: 'h-5 w-5 border-2',
  lg: 'h-10 w-10 border-4',
};

const variantClasses = {
  white: 'border-white border-t-transparent',
  dark: 'border-ink-400 border-t-ink-800',
  blue: 'border-ink-300 border-t-blue-500',
};

export function LoadingSpinner({
  size = 'sm',
  variant = 'white',
  className,
}: {
  size?: keyof typeof sizeClasses;
  variant?: keyof typeof variantClasses;
  className?: string;
}) {
  return (
    <span
      className={`inline-block animate-spin rounded-full ${sizeClasses[size]} ${variantClasses[variant]}${className ? ` ${className}` : ''}`}
    />
  );
}
