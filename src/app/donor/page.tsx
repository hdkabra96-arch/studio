import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Droplets, HandHeart, Calendar, Download, ArrowRight } from "lucide-react";
import { donationHistory } from "@/lib/placeholder-data";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import Link from "next/link";


export default function DonorDashboard() {
  return (
    <>
      <PageHeader title="Welcome, Donor!" subtitle="Your actions save lives. Thank you for your contribution." />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card className="flex flex-col justify-between hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-4">
              <Droplets className="size-8 text-primary" />
              <CardTitle className="font-headline text-2xl">Donate Blood</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Find a nearby donation camp or hospital and book an appointment to donate blood.</p>
          </CardContent>
          <CardFooter>
            <Button className="w-full">
                Find Donation Centers <ArrowRight className="ml-2 size-4" />
            </Button>
          </CardFooter>
        </Card>
        <Card className="flex flex-col justify-between hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-4">
                <HandHeart className="size-8 text-accent-foreground" />
                <CardTitle className="font-headline text-2xl">Register as Organ Donor</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Pledge to donate your organs and give the gift of life to someone in need.</p>
          </CardContent>
          <CardFooter>
            <Button variant="secondary" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                Pledge Your Organs <ArrowRight className="ml-2 size-4" />
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2"><Calendar className="size-5" /> Upcoming Appointment</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
                <p className="text-lg font-bold">Blood Donation</p>
                <p className="text-muted-foreground">July 28, 2024 at 10:00 AM</p>
                <p className="text-sm text-muted-foreground">City Blood Bank</p>
                <Button variant="outline" className="mt-4">Reschedule</Button>
            </CardContent>
        </Card>

        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle className="font-headline">Donation History</CardTitle>
                <CardDescription>A record of your past donations and pledges.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableBody>
                        {donationHistory.slice(0, 3).map(d => (
                            <TableRow key={d.id}>
                                <TableCell>{d.type}</TableCell>
                                <TableCell className="text-muted-foreground">{d.location}</TableCell>
                                <TableCell className="text-muted-foreground">{d.date}</TableCell>
                                <TableCell className="text-right">
                                    {d.certificate && <Button variant="ghost" size="icon"><Download className="size-4" /></Button>}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                <div className="text-center mt-4">
                    <Button variant="link" asChild>
                        <Link href="/donor/history">View all history</Link>
                    </Button>
                </div>
            </CardContent>
        </Card>
      </div>
    </>
  );
}
