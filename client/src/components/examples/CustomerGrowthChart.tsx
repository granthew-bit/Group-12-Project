import CustomerGrowthChart from '../CustomerGrowthChart';

export default function CustomerGrowthChartExample() {
  const mockData = [
    { month: 'Jan', customers: 245 },
    { month: 'Feb', customers: 312 },
    { month: 'Mar', customers: 289 },
    { month: 'Apr', customers: 401 },
    { month: 'May', customers: 478 },
    { month: 'Jun', customers: 523 },
  ];

  return (
    <div className="p-6 bg-background">
      <CustomerGrowthChart
        data={mockData}
        insight="You've grown by 113% in the last 6 months. Your Instagram campaigns are bringing in the most new customers, while your Facebook audience has plateaued."
      />
    </div>
  );
}
