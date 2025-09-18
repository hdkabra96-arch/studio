import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from 'date-fns';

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

async function getUsers(): Promise<User[]> {
    const usersCol = query(collection(db, "users"), orderBy("createdAt", "desc"));
    const userSnapshot = await getDocs(usersCol);
    const userList = userSnapshot.docs.map(doc => doc.data() as User);
    return userList;
}

export default async function UsersPage() {
  const users = await getUsers();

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
        </CardContent>
      </Card>
    </div>
  );
}
