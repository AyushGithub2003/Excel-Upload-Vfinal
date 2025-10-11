import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  gradient?: 'primary' | 'secondary' | 'accent' | 'rainbow' | 'sunset' | 'ocean' | 'forest';
  animate?: boolean;
}

export function GradientText({ 
  children, 
  className,
  gradient = 'primary',
  animate = false
}: GradientTextProps) {
  const gradientClasses = {
    primary: 'bg-gradient-to-r from-primary to-primary/80',
    secondary: 'bg-gradient-to-r from-secondary to-secondary/80',
    accent: 'bg-gradient-to-r from-accent to-accent/80',
    rainbow: 'bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500',
    sunset: 'bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600',
    ocean: 'bg-gradient-to-r from-blue-500 via-teal-500 to-green-500',
    forest: 'bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500'
  };

  return (
    <span
      className={cn(
        "bg-clip-text text-transparent font-medium",
        gradientClasses[gradient],
        animate && "bg-[length:200%_200%] animate-[gradient_3s_ease-in-out_infinite]",
        className
      )}
    >
      {children}
      
      {animate && (
        <style>{`
          @keyframes gradient {
            0%, 100% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
          }
        `}</style>
      )}
    </span>
  );
}

// Preset gradient text components
export function PrimaryGradientText({ children, className, animate }: Omit<GradientTextProps, 'gradient'>) {
  return (
    <GradientText gradient="primary" className={className} animate={animate}>
      {children}
    </GradientText>
  );
}

export function RainbowText({ children, className, animate = true }: Omit<GradientTextProps, 'gradient'>) {
  return (
    <GradientText gradient="rainbow" className={className} animate={animate}>
      {children}
    </GradientText>
  );
}

export function SunsetText({ children, className, animate }: Omit<GradientTextProps, 'gradient'>) {
  return (
    <GradientText gradient="sunset" className={className} animate={animate}>
      {children}
    </GradientText>
  );
}

export function OceanText({ children, className, animate }: Omit<GradientTextProps, 'gradient'>) {
  return (
    <GradientText gradient="ocean" className={className} animate={animate}>
      {children}
    </GradientText>
  );
} 