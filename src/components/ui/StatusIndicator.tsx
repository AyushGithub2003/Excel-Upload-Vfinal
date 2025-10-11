import { ReactNode } from "react";
import { CheckCircle2, AlertCircle, Info, AlertTriangle, Loader2 } from "lucide-react";
import { cn } from "../../lib/utils";

interface StatusIndicatorProps {
  status: 'success' | 'error' | 'warning' | 'info' | 'loading';
  message: string;
  description?: string;
  action?: ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'subtle' | 'prominent';
}

export function StatusIndicator({ 
  status, 
  message, 
  description, 
  action, 
  className,
  size = 'md',
  variant = 'subtle'
}: StatusIndicatorProps) {
  const statusConfig = {
    success: {
      icon: CheckCircle2,
      bgColor: variant === 'subtle' 
        ? 'bg-green-50 dark:bg-green-950/20' 
        : 'bg-green-100 dark:bg-green-900/30',
      borderColor: 'border-green-200 dark:border-green-800',
      iconColor: 'text-green-600 dark:text-green-400',
      textColor: 'text-green-800 dark:text-green-200'
    },
    error: {
      icon: AlertCircle,
      bgColor: variant === 'subtle' 
        ? 'bg-red-50 dark:bg-red-950/20' 
        : 'bg-red-100 dark:bg-red-900/30',
      borderColor: 'border-red-200 dark:border-red-800',
      iconColor: 'text-red-600 dark:text-red-400',
      textColor: 'text-red-800 dark:text-red-200'
    },
    warning: {
      icon: AlertTriangle,
      bgColor: variant === 'subtle' 
        ? 'bg-yellow-50 dark:bg-yellow-950/20' 
        : 'bg-yellow-100 dark:bg-yellow-900/30',
      borderColor: 'border-yellow-200 dark:border-yellow-800',
      iconColor: 'text-yellow-600 dark:text-yellow-400',
      textColor: 'text-yellow-800 dark:text-yellow-200'
    },
    info: {
      icon: Info,
      bgColor: variant === 'subtle' 
        ? 'bg-blue-50 dark:bg-blue-950/20' 
        : 'bg-blue-100 dark:bg-blue-900/30',
      borderColor: 'border-blue-200 dark:border-blue-800',
      iconColor: 'text-blue-600 dark:text-blue-400',
      textColor: 'text-blue-800 dark:text-blue-200'
    },
    loading: {
      icon: Loader2,
      bgColor: variant === 'subtle' 
        ? 'bg-gray-50 dark:bg-gray-950/20' 
        : 'bg-gray-100 dark:bg-gray-900/30',
      borderColor: 'border-gray-200 dark:border-gray-800',
      iconColor: 'text-gray-600 dark:text-gray-400',
      textColor: 'text-gray-800 dark:text-gray-200'
    }
  };

  const sizeConfig = {
    sm: {
      padding: 'p-3',
      iconSize: 'w-4 h-4',
      messageSize: 'text-sm',
      descriptionSize: 'text-xs'
    },
    md: {
      padding: 'p-4',
      iconSize: 'w-5 h-5',
      messageSize: 'text-sm',
      descriptionSize: 'text-xs'
    },
    lg: {
      padding: 'p-6',
      iconSize: 'w-6 h-6',
      messageSize: 'text-base',
      descriptionSize: 'text-sm'
    }
  };

  const config = statusConfig[status];
  const sizes = sizeConfig[size];
  const Icon = config.icon;

  return (
    <div className={cn(
      "rounded-lg border flex items-start gap-3 transition-all duration-300",
      config.bgColor,
      config.borderColor,
      sizes.padding,
      className
    )}>
      <Icon className={cn(
        sizes.iconSize,
        config.iconColor,
        status === 'loading' && 'animate-spin',
        'flex-shrink-0 mt-0.5'
      )} />
      
      <div className="flex-1 min-w-0">
        <p className={cn(
          "font-medium",
          config.textColor,
          sizes.messageSize
        )}>
          {message}
        </p>
        
        {description && (
          <p className={cn(
            "mt-1 opacity-90",
            config.textColor,
            sizes.descriptionSize
          )}>
            {description}
          </p>
        )}
        
        {action && (
          <div className="mt-3">
            {action}
          </div>
        )}
      </div>
    </div>
  );
}

// Preset components for common use cases
export function SuccessStatus({ message, description, action, className }: Omit<StatusIndicatorProps, 'status'>) {
  return (
    <StatusIndicator 
      status="success" 
      message={message} 
      description={description} 
      action={action} 
      className={className} 
    />
  );
}

export function ErrorStatus({ message, description, action, className }: Omit<StatusIndicatorProps, 'status'>) {
  return (
    <StatusIndicator 
      status="error" 
      message={message} 
      description={description} 
      action={action} 
      className={className} 
    />
  );
}

export function WarningStatus({ message, description, action, className }: Omit<StatusIndicatorProps, 'status'>) {
  return (
    <StatusIndicator 
      status="warning" 
      message={message} 
      description={description} 
      action={action} 
      className={className} 
    />
  );
}

export function InfoStatus({ message, description, action, className }: Omit<StatusIndicatorProps, 'status'>) {
  return (
    <StatusIndicator 
      status="info" 
      message={message} 
      description={description} 
      action={action} 
      className={className} 
    />
  );
}

export function LoadingStatus({ message, description, className }: Omit<StatusIndicatorProps, 'status' | 'action'>) {
  return (
    <StatusIndicator 
      status="loading" 
      message={message} 
      description={description} 
      className={className} 
    />
  );
} 