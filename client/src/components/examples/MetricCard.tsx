import MetricCard from '../MetricCard';
import { DollarSign } from 'lucide-react';

export default function MetricCardExample() {
  return (
    <div className="p-6 bg-background">
      <MetricCard
        label="Total Revenue"
        value="$45,231"
        trend={12.5}
        insight="Revenue is up 12.5% from last month. Your Facebook ads are performing exceptionally well."
        icon={<DollarSign className="h-5 w-5" />}
      />
    </div>
  );
}
