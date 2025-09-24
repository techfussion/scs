'use client'
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import StudentDashboard from "../../components/student-dashboard";
import AdminDashboard from "../../components/admin-dashboard";

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (!storedUser) {
      router.push('/login');
      return;
    }
    setUser(JSON.parse(storedUser));
  }, [router]);

  if (!user) return null;

  return user.role === 'admin' ? 
    <AdminDashboard user={user} /> : 
    <StudentDashboard user={user} />;
}