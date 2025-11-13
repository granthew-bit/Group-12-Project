import ROICalculator from '../ROICalculator';

export default function ROICalculatorExample() {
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

  return (
    <div className="p-6 bg-background">
      <ROICalculator
        monthlySavings={mockSavings}
        timesSaved={12}
        projectedRevenue={28500}
      />
    </div>
  );
}
