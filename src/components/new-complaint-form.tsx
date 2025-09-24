import { X } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

function NewComplaintForm({ user }: { user: any }) {
    const router = useRouter();
  
    const [formData, setFormData] = useState({
      type: "Academic",
      subject: "",
      description: ""
    });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
  
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!formData.subject || !formData.description) {
        setError("Please fill in all fields");
        return;
      }
  
      const newComplaint = {
        id: `c${Date.now()}`,
        studentId: user.id,
        studentName: user.name,
        status: "Submitted",
        date: new Date().toISOString().split('T')[0],
        responses: [],
        ...formData
      };
  
      const complaints = JSON.parse(localStorage.getItem("complaints") || "[]");
      complaints.push(newComplaint);
      localStorage.setItem("complaints", JSON.stringify(complaints));
      
      setSuccess(true);
      setTimeout(() => router.push("/dashboard"), 1500);
    };
  
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-lg">
          <div className="text-center">
            <h2 className="text-2xl font-bold">New Complaint</h2>
            <button
              onClick={() => router.push("/dashboard")}
              className="p-1 text-gray-500 hover:text-gray-700"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
  
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="p-3 text-red-700 bg-red-100 rounded-md">{error}</div>}
            {success && <div className="p-3 text-green-700 bg-green-100 rounded-md">Complaint submitted successfully!</div>}
  
            <div>
              <label className="block text-sm font-medium text-gray-700">Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                className="w-full p-2 mt-1 border rounded-md"
              >
                <option value="Academic">Academic</option>
                <option value="Infrastructure">Infrastructure</option>
                <option value="Financial">Financial</option>
                <option value="Other">Other</option>
              </select>
            </div>
  
            <div>
              <label className="block text-sm font-medium text-gray-700">Subject</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                className="w-full p-2 mt-1 border rounded-md"
              />
            </div>
  
            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full p-2 mt-1 border rounded-md h-32"
              />
            </div>
  
            <button
              type="submit"
              className="w-full px-4 py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
            >
              Submit Complaint
            </button>
          </form>
        </div>
      </div>
    );
  }

export default NewComplaintForm;