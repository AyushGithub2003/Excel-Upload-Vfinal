import type { ReactNode, MouseEvent } from "react";
import { useState } from "react";
import { Button } from "./button.tsx";
import type { ButtonProps } from "./button.tsx";
import { cn } from "../../lib/utils";
import { Loader2 } from "lucide-react";

interface AnimatedButtonProps extends ButtonProps {
  children: ReactNode;
  loading?: boolean;
  loadingText?: string;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  animation?: 'scale' | 'pulse' | 'bounce' | 'shake' | 'none';
  ripple?: boolean;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  variant?: 'default' | 'secondary' | 'outline' | 'ghost';
}

export function AnimatedButton({
  children,
  loading = false,
  loadingText,
  icon,
  iconPosition = 'left',
  animation = 'scale',
  ripple = true,
  className,
  onClick,
  disabled,
  variant = 'default',
  ...props
}: AnimatedButtonProps) {
  const [isClicked, setIsClicked] = useState(false);
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const animationClasses = {
    scale: 'hover:scale-105 active:scale-95',
    pulse: 'hover:animate-pulse',
    bounce: 'hover:animate-bounce',
    shake: 'hover:animate-[shake_0.5s_ease-in-out]',
    none: ''
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) return;

    // Create ripple effect
    if (ripple) {
      const button = event.currentTarget;
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      
      const newRipple = {
        id: Date.now(),
        x,
        y
      };
      
      setRipples(prev => [...prev, newRipple]);
      
      // Remove ripple after animation
      setTimeout(() => {
        setRipples(prev => prev.filter(r => r.id !== newRipple.id));
      }, 600);
    }

    // Click animation
    setIsClicked(true);
    setTimeout(() => setIsClicked(false), 150);

    if (onClick) {
      onClick(event);
    }
  };

  return (
    <Button
      {...props}
      variant={variant}
      className={cn(
        "relative overflow-hidden transition-all duration-200",
        animationClasses[animation],
        isClicked && "transform translate-y-[1px]",
        loading && "cursor-not-allowed",
        className
      )}
      onClick={handleClick}
      disabled={disabled || loading}
    >
      {/* Ripple effects */}
      {ripples.map(ripple => (
        <span
          key={ripple.id}
          className="absolute pointer-events-none rounded-full bg-white/30 animate-[ripple_0.6s_linear]"
          style={{
            left: ripple.x - 10,
            top: ripple.y - 10,
            width: 20,
            height: 20
          }}
        />
      ))}

      {/* Content */}
      <span className="relative flex items-center justify-center gap-2">
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            {loadingText || children}
          </>
        ) : (
          <>
            {icon && iconPosition === 'left' && icon}
            {children}
            {icon && iconPosition === 'right' && icon}
          </>
        )}
      </span>

      <style>{`
        @keyframes ripple {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
      `}</style>
    </Button>
  );
}

// Preset animated buttons
export function PrimaryAnimatedButton(props: Omit<AnimatedButtonProps, 'variant'>) {
  return <AnimatedButton {...props} variant="default" />;
}

export function SecondaryAnimatedButton(props: Omit<AnimatedButtonProps, 'variant'>) {
  return <AnimatedButton {...props} variant="secondary" />;
}

export function OutlineAnimatedButton(props: Omit<AnimatedButtonProps, 'variant'>) {
  return <AnimatedButton {...props} variant="outline" />;
}

export function GhostAnimatedButton(props: Omit<AnimatedButtonProps, 'variant'>) {
  return <AnimatedButton {...props} variant="ghost" />;
} 