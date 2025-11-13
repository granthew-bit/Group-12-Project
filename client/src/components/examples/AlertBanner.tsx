import AlertBanner from '../AlertBanner';

export default function AlertBannerExample() {
  return (
    <div className="p-6 bg-background space-y-4">
      <AlertBanner
        type="opportunity"
        title="Untapped Audience Detected"
        message="Your TikTok channel is underutilized. 65% of your target demographic is active there, but you're only spending 5% of your budget on this platform."
        action="Optimize Budget"
        onAction={() => console.log('Optimize budget clicked')}
      />
    </div>
  );
}
