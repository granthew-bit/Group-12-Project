import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface ChannelData {
  channel: string;
  spend: number;
  conversions: number;
  roi: number;
  recommendation: 'invest' | 'maintain' | 'reduce';
}

interface ChannelComparisonCardProps {
  channels: ChannelData[];
}

export default function ChannelComparisonCard({ channels }: ChannelComparisonCardProps) {
  const getRecommendationBadge = (recommendation: 'invest' | 'maintain' | 'reduce') => {
    const config = {
      invest: { label: 'INVEST MORE', variant: 'default' as const },
      maintain: { label: 'MAINTAIN', variant: 'secondary' as const },
      reduce: { label: 'REDUCE SPEND', variant: 'outline' as const }
    };
    return <Badge variant={config[recommendation].variant}>{config[recommendation].label}</Badge>;
  };

  const chartData = channels.map(ch => ({
    name: ch.channel,
    ROI: ch.roi,
    Conversions: ch.conversions
  }));

  return (
    <Card data-testid="card-channel-comparison">
      <CardHeader>
        <CardTitle className="text-lg font-medium">Channel Performance Comparison</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis 
              dataKey="name" 
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis 
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '6px'
              }}
            />
            <Legend />
            <Bar dataKey="ROI" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Conversions" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>

        <div className="space-y-3">
          {channels.map((channel, idx) => (
            <div 
              key={idx}
              className="flex items-center justify-between gap-4 p-3 border border-card-border rounded-md"
              data-testid={`item-channel-${idx}`}
            >
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold">{channel.channel}</span>
                  {getRecommendationBadge(channel.recommendation)}
                </div>
                <div className="text-sm text-muted-foreground">
                  ${channel.spend.toLocaleString()} spend • {channel.conversions} conversions • {channel.roi}x ROI
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-muted/50 rounded-md">
          <p className="text-sm leading-relaxed">
            <span className="font-semibold">Recommendation:</span> Shift 30% of your Facebook budget to Instagram, 
            which is showing 2.5x better ROI. Consider pausing Google Ads temporarily while optimizing your landing pages.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
