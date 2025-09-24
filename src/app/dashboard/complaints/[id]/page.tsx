'use client'
import { useParams } from "next/navigation";
import ComplaintDetail from "@/components/complaint-detail";
import { getCurrentUser } from "@/lib/auth";

export default function ComplaintDetailPage() {
  const params = useParams();
  const user = getCurrentUser();
  
  if (!user) return null;
  
  return <ComplaintDetail 
    user={user}
    complaintId={params.id as string}
  />;
}