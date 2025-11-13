import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface CustomerGrowthChartProps {
  data: Array<{ month: string; customers: number }>;
  insight: string;
}

export default function CustomerGrowthChart({ data, insight }: CustomerGrowthChartProps) {
  return (
    <Card data-testid="card-customer-growth">
      <CardHeader>
        <CardTitle className="text-lg font-medium">Net New Customer Growth</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis 
              dataKey="month" 
              className="text-xs text-muted-foreground"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis 
              className="text-xs text-muted-foreground"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '6px'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="customers" 
              stroke="hsl(var(--primary))" 
              strokeWidth={3}
              dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
        <div className="p-4 bg-muted/50 rounded-md">
          <p className="text-base leading-relaxed" data-testid="text-growth-insight">
            <span className="font-semibold">What this means:</span> {insight}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
