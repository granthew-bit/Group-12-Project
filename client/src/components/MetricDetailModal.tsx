import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Badge } from "@/components/ui/badge";

interface MetricDetailModalProps {
  open: boolean;
  onClose: () => void;
  metricType: 'revenue' | 'customers' | 'conversion' | 'roi' | null;
}

export default function MetricDetailModal({ open, onClose, metricType }: MetricDetailModalProps) {
  if (!metricType) return null;

  const getMetricDetails = () => {
    switch (metricType) {
      case 'revenue':
        return {
          title: 'Total Revenue Deep Dive',
          trends: [
            { month: 'Jan', revenue: 38420, facebook: 15200, instagram: 14800, google: 6420, tiktok: 2000 },
            { month: 'Feb', revenue: 39850, facebook: 15800, instagram: 15200, google: 6350, tiktok: 2500 },
            { month: 'Mar', revenue: 41230, facebook: 16100, instagram: 15800, google: 6530, tiktok: 2800 },
            { month: 'Apr', revenue: 42890, facebook: 16500, instagram: 16200, google: 6890, tiktok: 3300 },
            { month: 'May', revenue: 44120, facebook: 16200, instagram: 17100, google: 7020, tiktok: 3800 },
            { month: 'Jun', revenue: 45231, facebook: 15800, instagram: 18200, google: 7231, tiktok: 4000 },
          ],
          breakdown: [
            { name: 'Instagram', value: 18200, color: 'hsl(var(--chart-2))' },
            { name: 'Facebook', value: 15800, color: 'hsl(var(--chart-1))' },
            { name: 'Google Ads', value: 7231, color: 'hsl(var(--chart-3))' },
            { name: 'TikTok', value: 4000, color: 'hsl(var(--chart-4))' },
          ],
          insights: [
            'Instagram revenue has grown 23% month-over-month, now your top earner',
            'Facebook revenue declining 2.5% despite increased ad spend - consider reallocation',
            'TikTok showing 100% growth with minimal investment - high potential channel',
            'Average order value increased from $42 to $47 across all channels'
          ]
        };
      case 'customers':
        return {
          title: 'New Customer Acquisition Analysis',
          trends: [
            { month: 'Jan', customers: 245, organic: 82, paid: 163 },
            { month: 'Feb', customers: 312, organic: 95, paid: 217 },
            { month: 'Mar', customers: 289, organic: 88, paid: 201 },
            { month: 'Apr', customers: 401, organic: 118, paid: 283 },
            { month: 'May', customers: 478, organic: 142, paid: 336 },
            { month: 'Jun', customers: 523, organic: 165, paid: 358 },
          ],
          breakdown: [
            { name: 'Instagram Ads', value: 142, color: 'hsl(var(--chart-2))' },
            { name: 'Facebook Ads', value: 98, color: 'hsl(var(--chart-1))' },
            { name: 'Organic Search', value: 165, color: 'hsl(var(--chart-3))' },
            { name: 'Google Ads', value: 76, color: 'hsl(var(--chart-4))' },
            { name: 'TikTok', value: 18, color: 'hsl(var(--chart-5))' },
            { name: 'Direct', value: 24, color: 'hsl(var(--muted))' },
          ],
          insights: [
            'Organic traffic growing 15% monthly - your SEO efforts are paying off',
            'Customer acquisition cost (CAC) dropped from $23 to $19 per customer',
            'Instagram driving highest quality customers with 78% retention rate',
            '32% of new customers come from referrals - consider implementing referral program'
          ]
        };
      case 'conversion':
        return {
          title: 'Conversion Rate Optimization',
          trends: [
            { month: 'Jan', rate: 3.2, landing: 3.1, product: 3.3, checkout: 3.2 },
            { month: 'Feb', rate: 3.4, landing: 3.3, product: 3.5, checkout: 3.4 },
            { month: 'Mar', rate: 3.3, landing: 3.2, product: 3.4, checkout: 3.3 },
            { month: 'Apr', rate: 3.5, landing: 3.4, product: 3.6, checkout: 3.5 },
            { month: 'May', rate: 3.6, landing: 3.5, product: 3.7, checkout: 3.6 },
            { month: 'Jun', rate: 3.8, landing: 3.8, product: 3.9, checkout: 3.7 },
          ],
          breakdown: [
            { name: 'Desktop', value: 4.2, color: 'hsl(var(--chart-1))' },
            { name: 'Mobile', value: 3.5, color: 'hsl(var(--chart-2))' },
            { name: 'Tablet', value: 3.7, color: 'hsl(var(--chart-3))' },
          ],
          insights: [
            'Landing page redesign increased conversion by 22% in June',
            'Mobile conversion still lags desktop by 0.7% - optimize mobile checkout',
            'Exit rate dropped from 68% to 52% on product pages',
            'A/B test shows green CTA buttons outperform blue by 12%'
          ]
        };
      case 'roi':
        return {
          title: 'Return on Investment Analysis',
          trends: [
            { month: 'Jan', roi: 2.8, facebook: 2.1, instagram: 3.2, google: 2.9, tiktok: 2.5 },
            { month: 'Feb', roi: 2.7, facebook: 1.9, instagram: 3.4, google: 2.7, tiktok: 2.8 },
            { month: 'Mar', roi: 2.6, facebook: 1.8, instagram: 3.5, google: 2.5, tiktok: 2.9 },
            { month: 'Apr', roi: 2.5, facebook: 1.6, instagram: 3.6, google: 2.3, tiktok: 3.0 },
            { month: 'May', roi: 2.4, facebook: 1.5, instagram: 3.7, google: 2.2, tiktok: 2.9 },
            { month: 'Jun', roi: 2.4, facebook: 1.5, instagram: 3.8, google: 2.2, tiktok: 2.9 },
          ],
          breakdown: [
            { name: 'Instagram', value: 3.8, color: 'hsl(var(--chart-2))' },
            { name: 'TikTok', value: 2.9, color: 'hsl(var(--chart-4))' },
            { name: 'Google Ads', value: 2.2, color: 'hsl(var(--chart-3))' },
            { name: 'Facebook', value: 1.5, color: 'hsl(var(--chart-1))' },
          ],
          insights: [
            'Overall ROI trending down due to Facebook underperformance',
            'Instagram consistently delivers 3.5x+ ROI - your best performing channel',
            'Recommend shifting $1,500/month from Facebook to Instagram',
            'TikTok ROI stabilizing at 2.9x with room for growth through increased budget'
          ]
        };
      default:
        return null;
    }
  };

  const details = getMetricDetails();
  if (!details) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto" data-testid={`modal-metric-detail-${metricType}`}>
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">{details.title}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Trend Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-medium">6-Month Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                {metricType === 'conversion' ? (
                  <LineChart data={details.trends}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="month" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                    <YAxis tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '6px'
                      }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="rate" name="Overall" stroke="hsl(var(--chart-1))" strokeWidth={3} />
                    <Line type="monotone" dataKey="landing" name="Landing Page" stroke="hsl(var(--chart-2))" strokeWidth={2} />
                    <Line type="monotone" dataKey="product" name="Product Page" stroke="hsl(var(--chart-3))" strokeWidth={2} />
                  </LineChart>
                ) : (
                  <BarChart data={details.trends}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="month" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                    <YAxis tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '6px'
                      }}
                    />
                    <Legend />
                    {metricType === 'revenue' && (
                      <>
                        <Bar dataKey="instagram" name="Instagram" stackId="a" fill="hsl(var(--chart-2))" />
                        <Bar dataKey="facebook" name="Facebook" stackId="a" fill="hsl(var(--chart-1))" />
                        <Bar dataKey="google" name="Google" stackId="a" fill="hsl(var(--chart-3))" />
                        <Bar dataKey="tiktok" name="TikTok" stackId="a" fill="hsl(var(--chart-4))" />
                      </>
                    )}
                    {metricType === 'customers' && (
                      <>
                        <Bar dataKey="paid" name="Paid Ads" fill="hsl(var(--chart-1))" />
                        <Bar dataKey="organic" name="Organic" fill="hsl(var(--chart-2))" />
                      </>
                    )}
                    {metricType === 'roi' && (
                      <>
                        <Bar dataKey="instagram" name="Instagram" fill="hsl(var(--chart-2))" />
                        <Bar dataKey="facebook" name="Facebook" fill="hsl(var(--chart-1))" />
                        <Bar dataKey="google" name="Google" fill="hsl(var(--chart-3))" />
                        <Bar dataKey="tiktok" name="TikTok" fill="hsl(var(--chart-4))" />
                      </>
                    )}
                  </BarChart>
                )}
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Channel Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-medium">
                {metricType === 'conversion' ? 'Breakdown by Device' : 'Breakdown by Channel'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={details.breakdown}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {details.breakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '6px'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-3">
                  {details.breakdown.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-muted/50 rounded-md">
                      <div className="flex items-center gap-2">
                        <div
                          className="h-3 w-3 rounded-sm"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="font-medium text-sm">{item.name}</span>
                      </div>
                      <span className="font-mono font-semibold">
                        {metricType === 'conversion' ? `${item.value}%` : item.value.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Insights */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-medium">Key Insights & Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {details.insights.map((insight, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 border border-card-border rounded-md">
                    <Badge variant="secondary" className="mt-0.5">{idx + 1}</Badge>
                    <p className="text-sm leading-relaxed flex-1">{insight}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}
