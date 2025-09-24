'use client'
import { Bell, LogOut, Search, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { Fragment, useEffect, useState } from "react";
import { handleLogout } from "@/lib/auth";

function AdminDashboard({ user }: { user: any}) {
    const router = useRouter();
    
    interface Complaint {
      id: string;
      studentId: string;
      studentName: string;
      type: string;
      subject: string;
      description: string;
      status: string;
      date: string;
      responses?: {
        id: string;
        userId: string;
        userName: string;
        message: string;
        date: string;
      }[];
    }
  
    const [complaints, setComplaints] = useState<Complaint[]>([]);
    const [filteredComplaints, setFilteredComplaints] = useState<Complaint[]>([]);
    const [statusFilter, setStatusFilter] = useState("All");
    const [typeFilter, setTypeFilter] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
    const [responseText, setResponseText] = useState("");
    const [activeTab, setActiveTab] = useState<"complaints" | "students">("complaints");
    const [students, setStudents] = useState<any[]>([]);
    
    // Load complaints from localStorage
    useEffect(() => {
      const allComplaints = JSON.parse(localStorage.getItem("complaints") || "[]");
      setComplaints(allComplaints);
      setFilteredComplaints(allComplaints);
    }, []);

    // Load students from localStorage
    useEffect(() => {
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const studentUsers = users.filter((u: any) => u.role === "student");
        setStudents(studentUsers);
      }, []);
    
    // Filter complaints based on status, type and search query
    useEffect(() => {
      let filtered = complaints;
      
      if (statusFilter !== "All") {
        filtered = filtered.filter(c => c.status === statusFilter);
      }
      
      if (typeFilter !== "All") {
        filtered = filtered.filter(c => c.type === typeFilter);
      }
      
      if (searchQuery) {
        filtered = filtered.filter(c => 
          c.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
      
      setFilteredComplaints(filtered);
    }, [statusFilter, typeFilter, searchQuery, complaints]);
  
    // Get unique complaint types
    const complaintTypes = ["All", ...new Set(complaints.map(c => c.type))];
    
    // Get status color
    const getStatusColor = (status: string) => {
      switch (status) {
        case "Submitted": return "bg-blue-100 text-blue-800";
        case "Under Review": return "bg-yellow-100 text-yellow-800";
        case "In Progress": return "bg-purple-100 text-purple-800";
        case "Resolved": return "bg-green-100 text-green-800";
        case "Rejected": return "bg-red-100 text-red-800";
        default: return "bg-gray-100 text-gray-800";
      }
    };
  
    // View complaint details
    const viewComplaintDetail = (id: string) => {
      setSelectedComplaint(complaints.find(c => c.id === id) || null);
      router.push(`/dashboard/complaints/${id}`);
    };

    const viewStudentComplaints = (studentId: string) => {
        const studentComplaints = complaints.filter(c => c.studentId === studentId);
        setFilteredComplaints(studentComplaints);
        setActiveTab("complaints");
    };
    
    // Update complaint status
    const updateStatus = (newStatus: string) => {
      if (!selectedComplaint) return;
      
      const updatedComplaints = complaints.map(c => {
        if (c.id === selectedComplaint.id) {
          return { ...c, status: newStatus };
        }
        return c;
      });
      
      localStorage.setItem("complaints", JSON.stringify(updatedComplaints));
      setComplaints(updatedComplaints);
      setSelectedComplaint({ ...selectedComplaint, status: newStatus });
    };
    
    // Add response to complaint
    const addResponse = () => {
      if (!selectedComplaint || !responseText.trim()) return;
      
      const newResponse = {
        id: `r${Date.now()}`,
        userId: user.id,
        userName: user.name,
        message: responseText,
        date: new Date().toISOString().split('T')[0]
      };
      
      const updatedComplaints = complaints.map(c => {
        if (c.id === selectedComplaint.id) {
          const responses = [...(c.responses || []), newResponse];
          return { ...c, responses };
        }
        return c;
      });
      
      localStorage.setItem("complaints", JSON.stringify(updatedComplaints));
      setComplaints(updatedComplaints);
      setSelectedComplaint({
        ...selectedComplaint,
        responses: [...(selectedComplaint.responses || []), newResponse]
      });
      setResponseText("");
    };
    
    return (
      <div className="flex h-screen bg-gray-100">
        {/* Sidebar */}
        <div className="hidden md:flex md:flex-shrink-0">
          <div className="flex flex-col w-64 bg-indigo-800">
            <div className="flex items-center justify-center h-16 px-4 bg-indigo-900">
              <h2 className="text-lg font-bold text-white">Admin Dashboard</h2>
            </div>
            <div className="flex flex-col flex-1 overflow-y-auto">
            <nav className="flex-1 px-2 py-4 space-y-1">
                <button
                    onClick={() => {
                        setActiveTab("complaints");
                        setFilteredComplaints(complaints);
                    }}
                    className={`flex items-center w-full px-2 py-2 text-sm rounded-md ${
                        activeTab === "complaints" ? "bg-indigo-700 text-white" : "text-indigo-100 hover:bg-indigo-700"
                    }`}
                    >
                    <Bell className="w-5 h-5 mr-3" />
                    Complaints
                </button>
                <button
                    onClick={() => setActiveTab("students")}
                    className={`flex items-center w-full px-2 py-2 text-sm rounded-md ${
                        activeTab === "students" ? "bg-indigo-700 text-white" : "text-indigo-100 hover:bg-indigo-700"
                    }`}
                    >
                    <User className="w-5 h-5 mr-3" />
                    Students
                </button>
            </nav>
            </div>
            <div className="flex items-center justify-between p-4 border-t border-indigo-700">
              <div className="flex items-center">
                <div className="flex items-center justify-center w-8 h-8 bg-indigo-600 rounded-full">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-white">{user.name}</p>
                  <p className="text-xs text-indigo-300">Administrator</p>
                </div>
              </div>
              <button
                onClick={() => {
                    handleLogout();
                    router.replace("/login")
                }}
                className="p-1 text-indigo-300 rounded-md hover:text-white"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Main content */}
        <div className="flex flex-col flex-1 overflow-hidden">
          {/* Students list */}
          {activeTab === "students" && (
            <div className="p-4">
            <h3 className="text-lg font-semibold mb-4">Registered Students</h3>
            <div className="grid gap-4">
                {students.map(student => (
                <div key={student.id} className="p-4 bg-white rounded-lg shadow-sm">
                    <div className="flex justify-between items-center">
                    <div>
                        <h4 className="font-medium">{student.name}</h4>
                        <p className="text-sm text-gray-600">{student.email}</p>
                        <p className="text-sm text-gray-500">Student ID: {student.studentId}</p>
                    </div>
                    <button
                        onClick={() => viewStudentComplaints(student.id)}
                        className="px-3 py-1 text-sm bg-indigo-100 text-indigo-700 rounded-md hover:bg-indigo-200"
                    >
                        View Complaints
                    </button>
                    </div>
                </div>
                ))}
            </div>
            </div>
          )}
  
          {/* Complaints list */}
          {activeTab === "complaints" && (
            <Fragment>
                {/* Header */}
                <div className="flex items-center justify-between p-4 bg-white border-b">
                    <div className="flex items-center space-x-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                        <input
                        type="text"
                        placeholder="Search complaints..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border rounded-md"
                        />
                    </div>
                    </div>
                </div>
  
                {/* Filters */}
                <div className="flex items-center p-4 space-x-4 bg-white">
                    <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-4 py-2 border rounded-md"
                    >
                    <option value="All">All Statuses</option>
                    <option value="Submitted">Submitted</option>
                    <option value="Under Review">Under Review</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Rejected">Rejected</option>
                    </select>
        
                    <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="px-4 py-2 border rounded-md"
                    >
                    {complaintTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                    ))}
                    </select>
                </div>

                <div className="flex-1 overflow-auto p-4">
                    <div className="grid gap-4">
                    {filteredComplaints.map((complaint) => (
                        <div 
                        key={complaint.id} 
                        className="p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                        onClick={() => viewComplaintDetail(complaint.id)}
                        >
                        <div className="flex items-center justify-between">
                            <h3 className="font-medium">{complaint.subject}</h3>
                            <span className={`px-2 py-1 text-sm rounded-full ${getStatusColor(complaint.status)}`}>
                            {complaint.status}
                            </span>
                        </div>
                        <div className="mt-2 text-sm text-gray-600">
                            <p>From: {complaint.studentName}</p>
                            <p className="mt-1">{complaint.description.substring(0, 100)}...</p>
                        </div>
                        <div className="flex items-center mt-2 text-sm text-gray-500">
                            <span className="mr-4">{complaint.date}</span>
                            <span className="px-2 py-1 bg-gray-100 rounded-full">{complaint.type}</span>
                        </div>
                        </div>
                    ))}
                    </div>
                </div>
            </Fragment>
            
          )}
        </div>
      </div>
    );
  }

  export default AdminDashboard;