import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Clock, TrendingUp } from "lucide-react";

interface ROISaving {
  category: string;
  amount: number;
  description: string;
}

interface ROICalculatorProps {
  monthlySavings: ROISaving[];
  timesSaved: number;
  projectedRevenue: number;
}

export default function ROICalculator({ monthlySavings, timesSaved, projectedRevenue }: ROICalculatorProps) {
  const totalSavings = monthlySavings.reduce((acc, saving) => acc + saving.amount, 0);
  const annualSavings = totalSavings * 12;

  return (
    <Card data-testid="card-roi-calculator">
      <CardHeader>
        <div className="flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-primary" />
          <CardTitle className="text-lg font-medium">ROI & Efficiency Gains</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-1">
            <div className="text-sm text-muted-foreground">Monthly Savings</div>
            <div className="text-2xl font-bold font-mono text-green-600 dark:text-green-400" data-testid="text-monthly-savings">
              ${totalSavings.toLocaleString()}
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-sm text-muted-foreground">Time Saved/Week</div>
            <div className="text-2xl font-bold font-mono" data-testid="text-time-saved">
              {timesSaved}h
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-sm text-muted-foreground">Projected Revenue</div>
            <div className="text-2xl font-bold font-mono text-primary" data-testid="text-projected-revenue">
              ${projectedRevenue.toLocaleString()}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Where You're Saving Money</h4>
          {monthlySavings.map((saving, idx) => (
            <div 
              key={idx}
              className="flex items-start justify-between gap-3 p-3 bg-muted/50 rounded-md"
              data-testid={`item-saving-${idx}`}
            >
              <div className="flex-1">
                <div className="font-medium text-sm">{saving.category}</div>
                <div className="text-xs text-muted-foreground mt-1">{saving.description}</div>
              </div>
              <div className="font-semibold font-mono text-green-600 dark:text-green-400">
                ${saving.amount.toLocaleString()}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-primary/10 border border-primary/20 rounded-md">
          <div className="flex items-start gap-3">
            <TrendingUp className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-semibold">Annual Impact</div>
              <div className="text-sm leading-relaxed text-muted-foreground">
                By following our recommendations, you'll save <span className="font-semibold text-foreground">${annualSavings.toLocaleString()}/year</span> and 
                free up <span className="font-semibold text-foreground">{timesSaved * 52} hours annually</span> to focus on growing your business.
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
