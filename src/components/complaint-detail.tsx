import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

function ComplaintDetail({ user, complaintId }: { user: any; complaintId: string }) {
    const [complaint, setComplaint] = useState<any>(null);
    const [responseText, setResponseText] = useState("");
    const [status, setStatus] = useState("");
    const router = useRouter();
    
    useEffect(() => {
      const complaints = JSON.parse(localStorage.getItem("complaints") ?? "[]");
      const foundComplaint = complaints.find((c: any) => c.id === complaintId);
      setComplaint(foundComplaint);
      setStatus(foundComplaint?.status || "");
    }, [complaintId]);
  
    const handleResponseSubmit = () => {
      if (!responseText.trim()) return;
  
      const newResponse = {
        id: `r${Date.now()}`,
        userId: user.id,
        userName: user.name,
        message: responseText,
        date: new Date().toISOString().split('T')[0]
      };
  
      const updatedComplaints = JSON.parse(localStorage.getItem("complaints") ?? "[]").map((c: any) => {
        if (c.id === complaintId) {
          return {
            ...c,
            responses: [...(c.responses || []), newResponse],
            status: user.role === "admin" ? status : c.status
          };
        }
        return c;
      });
  
      localStorage.setItem("complaints", JSON.stringify(updatedComplaints));
      setComplaint({...complaint, responses: [...(complaint?.responses || []), newResponse]});
      setResponseText("");
    };

    const handleStatusUpdate = (newStatus: string) => {
      const updatedComplaints = JSON.parse(localStorage.getItem("complaints") ?? "[]").map((c: any) => {
        if (c.id === complaintId) {
          return { ...c, status: newStatus };
        }
        return c;
      });
      
      localStorage.setItem("complaints", JSON.stringify(updatedComplaints));
      setComplaint((prev: typeof complaint) => prev ? { ...prev, status: newStatus } : null);
      alert("Status updated successfully!");
    };
  
    if (!complaint) return <div className="p-8 text-center">Loading...</div>;
  
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="w-full max-w-3xl p-8 bg-white rounded-lg shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">{complaint.subject}</h2>
            <button
              onClick={() => router.push("/dashboard")}
              className="p-1 text-gray-500 hover:text-gray-700"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
  
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-md">
              <p className="text-sm text-gray-600">{complaint.description}</p>
              <div className="flex items-center mt-4 space-x-4 text-sm">
                <span className="px-2 py-1 bg-blue-100 rounded-full">{complaint.type}</span>
                <span className="px-2 py-1 bg-green-100 rounded-full">{complaint.status}</span>
                <span className="text-gray-500">{complaint.date}</span>
              </div>
            </div>
  
            {user.role === "admin" && (
              <div className="p-4 bg-gray-50 rounded-md">
                <label className="block mb-2 text-sm font-medium">Update Status</label>
                <select
                  value={status}
                  onChange={(e) => {
                    const newStatus = e.target.value;
                    setStatus(newStatus);
                    handleStatusUpdate(newStatus);
                  }}
                  className="w-full p-2 border rounded-md"
                >
                  <option value="Submitted">Submitted</option>
                  <option value="Under Review">Under Review</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            )}
  
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Responses</h3>
              {complaint.responses?.map((response: any) => (
                <div key={response.id} className="p-4 bg-gray-50 rounded-md">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{response.userName}</span>
                    <span className="text-sm text-gray-500">{response.date}</span>
                  </div>
                  <p className="text-gray-600">{response.message}</p>
                </div>
              ))}
              {complaint.responses?.length === 0 && (
                <p className="text-gray-500">No responses yet</p>
              )}
            </div>
  
            {(user.role === "admin" || user.id === complaint.studentId) && (
              <div className="space-y-4">
                <textarea
                  value={responseText}
                  onChange={(e) => setResponseText(e.target.value)}
                  placeholder="Add a response..."
                  className="w-full p-2 border rounded-md h-24"
                />
                <button
                  onClick={handleResponseSubmit}
                  className="px-4 py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
                >
                  Post Response
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

export default ComplaintDetail;