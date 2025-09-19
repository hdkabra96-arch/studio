import { Droplets, HeartPulse, UserCheck, BellRing, Check, X } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { hospitalStats, pendingRequests, recentMatches } from "@/lib/placeholder-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const iconMap = {
  "Blood Units (A+)": <Droplets className="h-4 w-4 text-muted-foreground" />,
  "Organs Needed": <HeartPulse className="h-4 w-4 text-muted-foreground" />,
  "Active Donors Nearby": <UserCheck className="h-4 w-4 text-muted-foreground" />,
  "Pending Matches": <BellRing className="h-4 w-4 text-muted-foreground" />,
};

export default function HospitalDashboard() {
  return (
    <>
      <PageHeader
        title="Hospital Dashboard"
        subtitle="Manage patient needs and donor interactions efficiently."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {hospitalStats.map((stat) => (
          <StatCard
            key={stat.name}
            title={stat.name}
            value={stat.value}
            icon={iconMap[stat.name as keyof typeof iconMap]}
            change={stat.change}
            changeType={stat.changeType as "positive" | "negative"}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Pending Requests</CardTitle>
            <CardDescription>Urgent needs for blood and organs.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead>Urgency</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingRequests.map((req) => (
                  <TableRow key={req.id}>
                    <TableCell>{req.type}</TableCell>
                    <TableCell>{req.patient}</TableCell>
                    <TableCell>
                      <Badge variant={req.urgency === "High" ? "destructive" : "secondary"}>{req.urgency}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Approve Donor Matches</CardTitle>
            <CardDescription>Review and confirm potential donor matches.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Donor</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentMatches.map((match) => (
                  <TableRow key={match.id}>
                    <TableCell>{match.donor}</TableCell>
                    <TableCell>{match.type}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" className="text-green-500 hover:text-green-500 hover:bg-green-100">
                        <Check className="size-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-500 hover:bg-red-100">
                        <X className="size-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
