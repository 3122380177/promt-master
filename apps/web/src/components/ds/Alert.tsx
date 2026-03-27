/**
 * Alert Component
 * 
 * Alert/notification component cho info, success, warning, error messages
 * 
 * Usage:
 * import { Alert } from './components/ds/Alert';
 * import { Info } from 'lucide-react';
 * 
 * <Alert variant="info" icon={Info} title="Information">
 *   This is an informational message
 * </Alert>
 * 
 * <Alert variant="success" dismissible onDismiss={() => {}}>
 *   Changes saved successfully!
 * </Alert>
 */

import { LucideIcon, X, AlertCircle, CheckCircle, AlertTriangle, Info } from 'lucide-react';
import { cn } from '../ui/utils';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

interface AlertProps {
  variant?: AlertVariant;
  icon?: LucideIcon;
  title?: string;
  children: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
}

const variantStyles: Record<AlertVariant, { bg: string; border: string; text: string; icon: LucideIcon }> = {
  info: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-900',
    icon: Info,
  },
  success: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-900',
    icon: CheckCircle,
  },
  warning: {
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
    text: 'text-yellow-900',
    icon: AlertTriangle,
  },
  error: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-900',
    icon: AlertCircle,
  },
};

export function Alert({
  variant = 'info',
  icon,
  title,
  children,
  dismissible = false,
  onDismiss,
  className,
}: AlertProps) {
  const styles = variantStyles[variant];
  const IconComponent = icon || styles.icon;

  return (
    <div
      role="alert"
      className={cn(
        'relative rounded-lg border p-4',
        styles.bg,
        styles.border,
        styles.text,
        className
      )}
    >
      <div className="flex gap-3">
        <IconComponent className="h-5 w-5 shrink-0 mt-0.5" />
        
        <div className="flex-1">
          {title && (
            <h5 className="mb-1 font-semibold">
              {title}
            </h5>
          )}
          <div className="text-sm">
            {children}
          </div>
        </div>

        {dismissible && onDismiss && (
          <button
            onClick={onDismiss}
            className="shrink-0 hover:opacity-70 transition-opacity"
            aria-label="Dismiss alert"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
