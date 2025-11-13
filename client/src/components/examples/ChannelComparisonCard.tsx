import ChannelComparisonCard from '../ChannelComparisonCard';

export default function ChannelComparisonCardExample() {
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
    <div className="p-6 bg-background">
      <ChannelComparisonCard channels={mockChannels} />
    </div>
  );
}
