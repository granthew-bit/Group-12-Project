import CustomerSegmentCard from '../CustomerSegmentCard';

export default function CustomerSegmentCardExample() {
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

  return (
    <div className="p-6 bg-background">
      <CustomerSegmentCard segments={mockSegments} />
    </div>
  );
}
