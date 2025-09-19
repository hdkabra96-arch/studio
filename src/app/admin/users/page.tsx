import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from 'date-fns';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";

interface User {
    uid: string;
    name: string;
    email: string;
    role: "donor" | "hospital" | "admin" | "volunteer";
    gender: string;
    createdAt: {
        seconds: number;
        nanoseconds: number;
    };
}

interface GetUsersResult {
  users: User[];
  error: string | null;
}

async function getUsers(): Promise<GetUsersResult> {
    try {
        const usersCol = query(collection(db, "users"), orderBy("createdAt", "desc"));
        const userSnapshot = await getDocs(usersCol);
        const userList = userSnapshot.docs.map(doc => doc.data() as User);
        return { users: userList, error: null };
    } catch (e: any) {
        console.error("Firestore error:", e.message);
        if (e.code === 'not-found' || e.code === 'permission-denied') {
            return { users: [], error: "Could not connect to the database. Please ensure Firestore is enabled and a database has been created in your Firebase project console." };
        }
        return { users: [], error: "An unexpected error occurred while fetching users." };
    }
}

export default async function UsersPage() {
  const { users, error } = await getUsers();

  const roleColors: { [key: string]: 'default' | 'secondary' | 'destructive' } = {
    admin: 'destructive',
    hospital: 'secondary',
    donor: 'default',
    volunteer: 'default'
  }

  return (
    <div>
      <PageHeader title="Manage Users" subtitle="View, edit, and verify user accounts." />
      <Card>
        <CardHeader>
            <CardTitle>All Users</CardTitle>
            <CardDescription>A list of all registered users in the system.</CardDescription>
        </CardHeader>
        <CardContent>
            {error ? (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Database Connection Error</AlertTitle>
                <AlertDescription>
                  {error} To create a database, go to the 
                  <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer" className="underline font-semibold"> Firebase Console</a>, 
                  select your project, and navigate to the Firestore Database section to create a new database.
                </AlertDescription>
              </Alert>
            ) : users.length === 0 ? (
                <div className="text-center text-muted-foreground py-12">No users found.</div>
            ) : (
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Gender</TableHead>
                            <TableHead>Joined</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.map((user) => (
                            <TableRow key={user.uid}>
                                <TableCell className="font-medium">{user.name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>
                                    <Badge variant={roleColors[user.role] || 'default'}>
                                        {user.role}
                                    </Badge>
                                </TableCell>
                                <TableCell className="capitalize">{user.gender}</TableCell>
                                <TableCell>{format(new Date(user.createdAt.seconds * 1000), 'PPP')}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
