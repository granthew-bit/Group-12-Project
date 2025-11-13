import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertCircle, TrendingUp, CheckCircle, X } from "lucide-react";
import { useState } from "react";

interface AlertBannerProps {
  type: 'opportunity' | 'warning' | 'success';
  title: string;
  message: string;
  action?: string;
  onAction?: () => void;
}

export default function AlertBanner({ type, title, message, action, onAction }: AlertBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const getIcon = () => {
    switch (type) {
      case 'opportunity':
        return <TrendingUp className="h-5 w-5" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5" />;
      case 'success':
        return <CheckCircle className="h-5 w-5" />;
    }
  };

  const getVariant = () => {
    switch (type) {
      case 'warning':
        return 'destructive';
      default:
        return 'default';
    }
  };

  return (
    <Alert variant={getVariant()} className="relative" data-testid={`alert-${type}`}>
      <div className="flex items-start gap-3">
        {getIcon()}
        <div className="flex-1 space-y-1">
          <AlertTitle className="font-semibold" data-testid={`text-alert-title-${type}`}>{title}</AlertTitle>
          <AlertDescription className="text-sm leading-relaxed" data-testid={`text-alert-message-${type}`}>
            {message}
          </AlertDescription>
        </div>
        <div className="flex items-center gap-2">
          {action && onAction && (
            <Button size="sm" onClick={onAction} data-testid={`button-alert-action-${type}`}>
              {action}
            </Button>
          )}
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8"
            onClick={() => setDismissed(true)}
            data-testid={`button-dismiss-alert-${type}`}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Alert>
  );
}
