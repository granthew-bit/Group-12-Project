import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, TrendingUp } from "lucide-react";

interface Segment {
  name: string;
  size: number;
  value: 'high' | 'medium' | 'low';
  revenue: number;
  engagement: number;
  recommendation: string;
}

interface CustomerSegmentCardProps {
  segments: Segment[];
}

export default function CustomerSegmentCard({ segments }: CustomerSegmentCardProps) {
  const getValueBadge = (value: 'high' | 'medium' | 'low') => {
    const variants = {
      high: 'default',
      medium: 'secondary',
      low: 'outline'
    } as const;
    return <Badge variant={variants[value]}>{value.toUpperCase()} VALUE</Badge>;
  };

  const totalSize = segments.reduce((acc, seg) => acc + seg.size, 0);

  return (
    <Card data-testid="card-customer-segments">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-primary" />
          <CardTitle className="text-lg font-medium">Customer Segment Intelligence</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Focus your marketing efforts on high-value segments for maximum ROI.
        </p>
        <div className="space-y-4">
          {segments.map((segment, idx) => {
            const percentage = ((segment.size / totalSize) * 100).toFixed(0);
            return (
              <div 
                key={idx}
                className="space-y-3 p-4 border border-card-border rounded-md"
                data-testid={`card-segment-${idx}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-semibold">{segment.name}</h4>
                      {getValueBadge(segment.value)}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {segment.size.toLocaleString()} customers ({percentage}%) • ${segment.revenue.toLocaleString()} avg revenue
                    </div>
                  </div>
                </div>
                
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all" 
                    style={{ width: `${segment.engagement}%` }}
                  />
                </div>
                <div className="text-xs text-muted-foreground">
                  {segment.engagement}% engagement rate
                </div>

                <p className="text-sm leading-relaxed" data-testid={`text-segment-recommendation-${idx}`}>
                  <span className="font-semibold text-foreground">Strategy:</span> {segment.recommendation}
                </p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
