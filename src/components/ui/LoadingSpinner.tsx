import { cn } from "../../lib/utils";

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'dots' | 'pulse' | 'bars';
  className?: string;
  color?: 'primary' | 'secondary' | 'accent' | 'muted';
}

export function LoadingSpinner({ 
  size = 'md', 
  variant = 'default',
  className,
  color = 'primary'
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  };

  const colorClasses = {
    primary: 'text-primary',
    secondary: 'text-secondary',
    accent: 'text-accent',
    muted: 'text-muted-foreground'
  };

  if (variant === 'dots') {
    return (
      <div className={cn("flex space-x-1", className)}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={cn(
              "rounded-full bg-current animate-pulse",
              size === 'sm' && 'w-1 h-1',
              size === 'md' && 'w-2 h-2',
              size === 'lg' && 'w-3 h-3',
              size === 'xl' && 'w-4 h-4',
              colorClasses[color]
            )}
            style={{
              animationDelay: `${i * 0.2}s`,
              animationDuration: '0.8s'
            }}
          />
        ))}
      </div>
    );
  }

  if (variant === 'pulse') {
    return (
      <div
        className={cn(
          "rounded-full bg-current animate-pulse",
          sizeClasses[size],
          colorClasses[color],
          className
        )}
      />
    );
  }

  if (variant === 'bars') {
    return (
      <div className={cn("flex space-x-1", className)}>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={cn(
              "bg-current animate-pulse",
              size === 'sm' && 'w-1 h-3',
              size === 'md' && 'w-1 h-4',
              size === 'lg' && 'w-2 h-6',
              size === 'xl' && 'w-2 h-8',
              colorClasses[color]
            )}
            style={{
              animationDelay: `${i * 0.15}s`,
              animationDuration: '0.8s'
            }}
          />
        ))}
      </div>
    );
  }

  // Default spinner
  return (
    <svg
      className={cn(
        "animate-spin",
        sizeClasses[size],
        colorClasses[color],
        className
      )}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

// Preset loading components
export function SmallSpinner(props: Omit<LoadingSpinnerProps, 'size'>) {
  return <LoadingSpinner {...props} size="sm" />;
}

export function MediumSpinner(props: Omit<LoadingSpinnerProps, 'size'>) {
  return <LoadingSpinner {...props} size="md" />;
}

export function LargeSpinner(props: Omit<LoadingSpinnerProps, 'size'>) {
  return <LoadingSpinner {...props} size="lg" />;
}

export function DotsLoader(props: Omit<LoadingSpinnerProps, 'variant'>) {
  return <LoadingSpinner {...props} variant="dots" />;
}

export function BarsLoader(props: Omit<LoadingSpinnerProps, 'variant'>) {
  return <LoadingSpinner {...props} variant="bars" />;
} 