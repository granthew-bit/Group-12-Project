import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string | number;
  trend?: number;
  insight: string;
  icon?: React.ReactNode;
  onClick?: () => void;
}

export default function MetricCard({ label, value, trend, insight, icon, onClick }: MetricCardProps) {
  const getTrendIcon = () => {
    if (trend === undefined) return null;
    if (trend > 0) return <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400" />;
    if (trend < 0) return <TrendingDown className="h-4 w-4 text-red-600 dark:text-red-400" />;
    return <Minus className="h-4 w-4 text-muted-foreground" />;
  };

  const getTrendColor = () => {
    if (trend === undefined) return "";
    if (trend > 0) return "text-green-600 dark:text-green-400";
    if (trend < 0) return "text-red-600 dark:text-red-400";
    return "text-muted-foreground";
  };

  return (
    <Card 
      data-testid={`card-metric-${label.toLowerCase().replace(/\s+/g, '-')}`}
      className={onClick ? "cursor-pointer hover-elevate active-elevate-2" : ""}
      onClick={onClick}
    >
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <div className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </div>
        {icon && <div className="text-muted-foreground">{icon}</div>}
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-baseline gap-3">
          <div className="text-3xl font-bold font-mono" data-testid={`text-metric-value-${label.toLowerCase().replace(/\s+/g, '-')}`}>
            {value}
          </div>
          {trend !== undefined && (
            <div className={`flex items-center gap-1 text-sm font-semibold ${getTrendColor()}`}>
              {getTrendIcon()}
              <span>{Math.abs(trend)}%</span>
            </div>
          )}
        </div>
        <p className="text-base leading-relaxed text-muted-foreground italic" data-testid={`text-insight-${label.toLowerCase().replace(/\s+/g, '-')}`}>
          {insight}
        </p>
      </CardContent>
    </Card>
  );
}
