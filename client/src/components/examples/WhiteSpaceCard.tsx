import WhiteSpaceCard from '../WhiteSpaceCard';

export default function WhiteSpaceCardExample() {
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

  return (
    <div className="p-6 bg-background">
      <WhiteSpaceCard opportunities={mockOpportunities} />
    </div>
  );
}
