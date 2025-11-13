import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, AlertTriangle } from "lucide-react";

interface WhiteSpaceOpportunity {
  channel: string;
  untappedAudience: number;
  currentSpend: number;
  recommendation: string;
}

interface WhiteSpaceCardProps {
  opportunities: WhiteSpaceOpportunity[];
}

export default function WhiteSpaceCard({ opportunities }: WhiteSpaceCardProps) {
  return (
    <Card data-testid="card-white-space">
      <CardHeader>
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-primary" />
          <CardTitle className="text-lg font-medium">White Space Opportunities</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          These channels have significant untapped potential based on your target audience.
        </p>
        <div className="space-y-3">
          {opportunities.map((opp, idx) => (
            <div 
              key={idx}
              className="p-4 border border-card-border rounded-md hover-elevate space-y-3"
              data-testid={`card-opportunity-${idx}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">{opp.channel}</h4>
                    <Badge variant="secondary">{opp.untappedAudience}% untapped</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Currently spending ${opp.currentSpend.toLocaleString()}/month
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed" data-testid={`text-recommendation-${idx}`}>
                <span className="font-semibold text-foreground">Action:</span> {opp.recommendation}
              </p>
              <Button size="sm" variant="outline" data-testid={`button-explore-${idx}`}>
                Explore Channel <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
