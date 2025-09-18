import { PageHeader } from "@/components/page-header";
import { HealthCheckForm } from "./components/health-check-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function HealthCheckPage() {
  return (
    <div>
      <PageHeader
        title="Donor Health Check"
        subtitle="Use AI to analyze a donor's health details for initial eligibility screening."
      />
      <Card>
        <CardHeader>
            <CardTitle className="font-headline">Eligibility Analyzer</CardTitle>
            <CardDescription>
                Paste the donor's health summary below. The AI will provide a preliminary eligibility status and flag potential concerns.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <HealthCheckForm />
        </CardContent>
      </Card>
    </div>
  );
}
