'use client'
import NewComplaintForm from "../../../components/new-complaint-form";

export default function NewComplaintPage() {
  const user = JSON.parse(localStorage.getItem('currentUser') || '{}');

  return <NewComplaintForm user={user} />;
}