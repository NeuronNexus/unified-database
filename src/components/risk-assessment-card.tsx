import { assessWorkerRisk } from "@/ai/flows/police-risk-assessment";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import type { Worker } from "@/lib/types";
import { AlertTriangle, Shield, List, Check, Ban, AlertCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

async function RiskAssessment({ worker }: { worker: Worker }) {
  const riskData = await assessWorkerRisk({
    workerId: worker.id,
    company: worker.company,
    shiftStatus: worker.shiftStatus,
    location: { latitude: 34.0522, longitude: -118.2437 }, // Mock location
    historicalRiskData: "Previous risk scores: 25, 30, 22.",
  });

  const getRiskLevelProps = () => {
    switch (riskData.riskLevel.toLowerCase()) {
      case "low":
        return { variant: "default", icon: <Check className="h-4 w-4 text-green-500" />, color: "bg-green-500" };
      case "medium":
        return { variant: "secondary", icon: <AlertCircle className="h-4 w-4 text-yellow-500" />, color: "bg-yellow-500" };
      case "high":
        return { variant: "destructive", icon: <Ban className="h-4 w-4" />, color: "bg-red-500" };
      default:
        return { variant: "outline", icon: null, color: "bg-gray-500" };
    }
  };

  const { variant, icon, color } = getRiskLevelProps();

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="text-primary"/>
            Risk Assessment
        </CardTitle>
        <CardDescription>AI-powered risk analysis for this worker.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between">
        <div className="space-y-4">
            <div className="text-center">
                <p className="text-sm text-muted-foreground">Risk Score</p>
                <p className="text-6xl font-bold">{riskData.riskScore}</p>
                <Progress value={riskData.riskScore} className="mt-2 h-2" indicatorclassname={color} />
            </div>
            <div className="flex justify-center">
                <Badge variant={variant} className="text-md gap-2 px-4 py-2">
                    {icon}
                    {riskData.riskLevel} Risk
                </Badge>
            </div>

            <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                    <AccordionTrigger>
                        <div className="flex items-center gap-2 font-semibold">
                            <List />
                            Contributing Factors
                        </div>
                    </AccordionTrigger>
                    <AccordionContent>
                        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                            {riskData.riskFactors.map((factor, i) => <li key={i}>{factor}</li>)}
                        </ul>
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                    <AccordionTrigger>
                        <div className="flex items-center gap-2 font-semibold">
                            <Shield />
                            Recommendations
                        </div>
                    </AccordionTrigger>
                    <AccordionContent>
                        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                            {riskData.recommendations.map((rec, i) => <li key={i}>{rec}</li>)}
                        </ul>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
      </CardContent>
    </Card>
  );
}

export default RiskAssessment;
