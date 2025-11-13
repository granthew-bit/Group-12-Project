import MetricCard from "@/components/MetricCard";
import AlertBanner from "@/components/AlertBanner";
import CustomerGrowthChart from "@/components/CustomerGrowthChart";
import WhiteSpaceCard from "@/components/WhiteSpaceCard";
import CustomerSegmentCard from "@/components/CustomerSegmentCard";
import ROICalculator from "@/components/ROICalculator";
import ChannelComparisonCard from "@/components/ChannelComparisonCard";
import MetricDetailModal from "@/components/MetricDetailModal";
import { DollarSign, Users, TrendingUp, Target } from "lucide-react";
import { useState } from "react";

export default function Dashboard() {
  const [selectedMetric, setSelectedMetric] = useState<'revenue' | 'customers' | 'conversion' | 'roi' | null>(null);
  // TODO: remove mock data - replace with real API calls
  const mockGrowthData = [
    { month: 'Jan', customers: 245 },
    { month: 'Feb', customers: 312 },
    { month: 'Mar', customers: 289 },
    { month: 'Apr', customers: 401 },
    { month: 'May', customers: 478 },
    { month: 'Jun', customers: 523 },
  ];

  const mockOpportunities = [
    {
      channel: 'TikTok',
      untappedAudience: 65,
      currentSpend: 500,
      recommendation: 'Increase budget to $2,000/month and create short-form video content. Your target demographic (ages 25-40) is highly active on this platform.'
    },
    {
      channel: 'Google Display Network',
      untappedAudience: 42,
      currentSpend: 0,
      recommendation: 'Start with a $1,500/month budget for remarketing campaigns to reach customers who visited your site but didn\'t convert.'
    }
  ];

  const mockSegments = [
    {
      name: 'Premium Buyers',
      size: 1240,
      value: 'high' as const,
      revenue: 450,
      engagement: 78,
      recommendation: 'Double down on Facebook and Instagram ads targeting this segment. They respond well to premium product showcases and limited-time offers.'
    },
    {
      name: 'Window Shoppers',
      size: 3850,
      value: 'medium' as const,
      revenue: 120,
      engagement: 45,
      recommendation: 'Use retargeting campaigns to convert browsers into buyers. Offer first-purchase discounts via email marketing.'
    },
    {
      name: 'One-time Purchasers',
      size: 2100,
      value: 'low' as const,
      revenue: 65,
      engagement: 22,
      recommendation: 'Reduce ad spend on this segment. Focus on email re-engagement campaigns with personalized product recommendations.'
    }
  ];

  const mockSavings = [
    {
      category: 'Marketing Agency Fees',
      amount: 2500,
      description: 'Automated campaign optimization reduces need for external consultants'
    },
    {
      category: 'Wasted Ad Spend',
      amount: 1800,
      description: 'Data-driven targeting eliminates spending on low-value customer segments'
    },
    {
      category: 'Team Efficiency',
      amount: 900,
      description: 'Automated reporting saves 12 hours/week of manual data compilation'
    }
  ];

  const mockChannels = [
    {
      channel: 'Instagram',
      spend: 3500,
      conversions: 142,
      roi: 3.8,
      recommendation: 'invest' as const
    },
    {
      channel: 'Facebook',
      spend: 5200,
      conversions: 98,
      roi: 1.5,
      recommendation: 'reduce' as const
    },
    {
      channel: 'Google Ads',
      spend: 2800,
      conversions: 76,
      roi: 2.2,
      recommendation: 'maintain' as const
    },
    {
      channel: 'TikTok',
      spend: 500,
      conversions: 18,
      roi: 2.9,
      recommendation: 'invest' as const
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold" data-testid="text-dashboard-title">
          Marketing Intelligence Dashboard
        </h1>
        <p className="text-sm text-muted-foreground">
          Data-driven insights to grow your business
        </p>
      </div>

      <AlertBanner
        type="opportunity"
        title="Untapped Audience Detected"
        message="Your TikTok channel is underutilized. 65% of your target demographic is active there, but you're only spending 5% of your budget on this platform."
        action="Optimize Budget"
        onAction={() => console.log('Optimize budget action triggered')}
      />

      <div className="grid grid-cols-2 gap-6">
        <MetricCard
          label="Total Revenue"
          value="$45,231"
          trend={12.5}
          insight="Revenue is up 12.5% from last month. Your Facebook ads are performing exceptionally well."
          icon={<DollarSign className="h-5 w-5" />}
          onClick={() => setSelectedMetric('revenue')}
        />
        <MetricCard
          label="New Customers"
          value="523"
          trend={24.3}
          insight="You acquired 523 new customers this month, a 24% increase. Instagram is your top acquisition channel."
          icon={<Users className="h-5 w-5" />}
          onClick={() => setSelectedMetric('customers')}
        />
        <MetricCard
          label="Conversion Rate"
          value="3.8%"
          trend={8.2}
          insight="Your conversion rate improved by 8.2%. The new landing page changes are working well."
          icon={<Target className="h-5 w-5" />}
          onClick={() => setSelectedMetric('conversion')}
        />
        <MetricCard
          label="ROI"
          value="2.4x"
          trend={-5.1}
          insight="Overall ROI decreased slightly due to increased Facebook spending. Consider reallocating budget to Instagram."
          icon={<TrendingUp className="h-5 w-5" />}
          onClick={() => setSelectedMetric('roi')}
        />
      </div>

      <MetricDetailModal
        open={selectedMetric !== null}
        onClose={() => setSelectedMetric(null)}
        metricType={selectedMetric}
      />

      <CustomerGrowthChart
        data={mockGrowthData}
        insight="You've grown by 113% in the last 6 months. Your Instagram campaigns are bringing in the most new customers, while your Facebook audience has plateaued."
      />

      <div className="grid grid-cols-2 gap-6">
        <WhiteSpaceCard opportunities={mockOpportunities} />
        <CustomerSegmentCard segments={mockSegments} />
      </div>

      <ROICalculator
        monthlySavings={mockSavings}
        timesSaved={12}
        projectedRevenue={28500}
      />

      <ChannelComparisonCard channels={mockChannels} />
    </div>
  );
}
