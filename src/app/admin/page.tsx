"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { BarChart2, CheckCircle, Hospital, Users, Activity } from "lucide-react";
import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { adminStats, donationTrends, recentActivities } from "@/lib/placeholder-data";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

const iconMap = {
  "Total Users": <Users className="h-4 w-4 text-muted-foreground" />,
  "Active Donations": <CheckCircle className="h-4 w-4 text-muted-foreground" />,
  "Hospitals Registered": <Hospital className="h-4 w-4 text-muted-foreground" />,
  "Pending Verifications": <Activity className="h-4 w-4 text-muted-foreground" />,
};

const chartConfig = {
  blood: { label: "Blood", color: "hsl(var(--primary))" },
  organ: { label: "Organ", color: "hsl(var(--accent))" },
};

export default function AdminDashboard() {
  return (
    <>
      <PageHeader
        title="Admin Dashboard"
        subtitle="Oversee and manage the entire Lifeline Link platform."
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {adminStats.map((stat) => (
          <Link href={stat.href || "#"} key={stat.name}>
            <StatCard
              title={stat.name}
              value={stat.value}
              icon={iconMap[stat.name as keyof typeof iconMap]}
              change={stat.change}
              changeType={stat.changeType as "positive" | "negative"}
            />
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <BarChart2 className="size-5" />
              Donation Trends
            </CardTitle>
            <CardDescription>Monthly blood and organ donation pledges.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-64 w-full">
              <ResponsiveContainer>
                <BarChart data={donationTrends}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} />
                  <YAxis />
                  <Tooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="blood" fill="var(--color-blood)" radius={4} />
                  <Bar dataKey="organ" fill="var(--color-organ)" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Activity className="size-5" />
              Recent Activities
            </CardTitle>
            <CardDescription>A log of recent user and system activities.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentActivities.map((activity) => (
                  <TableRow key={activity.id}>
                    <TableCell className="font-medium">{activity.user}</TableCell>
                    <TableCell>{activity.type}</TableCell>
                    <TableCell>
                      <Badge variant={activity.status === "Pending" ? "destructive" : "secondary"}>
                        {activity.status}
                      </Badge>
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
