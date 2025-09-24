'use client'
import { AlertCircle, Bell, CheckCircle, ChevronRight, Clock, Loader, LogOut, Search, User, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { handleLogout } from "@/lib/auth";

function StudentDashboard({ user }: { user: any}) {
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
    const [searchQuery, setSearchQuery] = useState("");
      
    // Load complaints from localStorage
    useEffect(() => {
      const allComplaints = JSON.parse(localStorage.getItem("complaints") || "[]");
      const userComplaints = allComplaints.filter((c: Complaint) => c.studentId === user.id);
      setComplaints(userComplaints);
      setFilteredComplaints(userComplaints);
    }, [user.id]);
    
    // Filter complaints based on status and search query
    useEffect(() => {
      let filtered = complaints;
      
      if (statusFilter !== "All") {
        filtered = filtered.filter(c => c.status === statusFilter);
      }
      
      if (searchQuery) {
        filtered = filtered.filter(c => 
          c.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
      
      setFilteredComplaints(filtered);
    }, [statusFilter, searchQuery, complaints]);
  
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
  
    // Get status icon
    const getStatusIcon = (status: string) => {
      switch (status) {
        case "Submitted": return <Clock className="w-4 h-4" />;
        case "Under Review": return <AlertCircle className="w-4 h-4" />;
        case "In Progress": return <Loader className="w-4 h-4" />;
        case "Resolved": return <CheckCircle className="w-4 h-4" />;
        case "Rejected": return <X className="w-4 h-4" />;
        default: return <Clock className="w-4 h-4" />;
      }
    };
    
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow">
          <div className="flex items-center justify-between px-4 py-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center px-3 py-2 text-sm bg-gray-100 rounded-full">
                <User className="w-4 h-4 mr-2 text-gray-500" />
                <span>{user.name}</span>
              </div>
              <button 
                onClick={() => {
                    handleLogout();
                    router.replace("/login")
                }}
                className="flex items-center px-3 py-2 text-sm text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                <LogOut className="w-4 h-4 mr-1" />
                Logout
              </button>
            </div>
          </div>
        </header>
        
        {/* Main content */}
        <main className="py-6">
          <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
            {/* Action bar */}
            <div className="flex flex-col justify-between mb-6 md:flex-row md:items-center">
              <div className="flex items-center space-x-2">
                <h2 className="text-xl font-semibold text-gray-800">My Complaints</h2>
                <span className="px-2.5 py-0.5 text-sm bg-gray-100 rounded-full">
                  {complaints.length}
                </span>
              </div>
              
              <div className="flex flex-col mt-4 space-y-3 md:flex-row md:space-y-0 md:space-x-3 md:mt-0">
                <div className="relative">
                  <Search className="absolute w-5 h-5 text-gray-400 left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Search complaints..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 md:w-64"
                  />
                </div>
                
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="All">All Statuses</option>
                  <option value="Submitted">Submitted</option>
                  <option value="Under Review">Under Review</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Rejected">Rejected</option>
                </select>
                
                <button 
                  onClick={() => router.push('/dashboard/new-complaint')}
                  className="px-4 py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  New Complaint
                </button>
              </div>
            </div>
            
            {/* Complaints list */}
            <div className="overflow-hidden bg-white shadow sm:rounded-md">
              {filteredComplaints.length > 0 ? (
                <ul className="divide-y divide-gray-200">
                  {filteredComplaints.map((complaint) => (
                    <li key={complaint.id}>
                      <div className="block hover:bg-gray-50">
                        <div className="px-4 py-4 sm:px-6">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <p className="text-sm font-medium text-indigo-600 truncate">
                                {complaint.subject}
                              </p>
                              <div className="ml-2 flex-shrink-0">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(complaint.status)}`}>
                                  {getStatusIcon(complaint.status)}
                                  <span className="ml-1">{complaint.status}</span>
                                </span>
                              </div>
                            </div>
                            <div className="flex flex-shrink-0 ml-2">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                {complaint.type}
                              </span>
                            </div>
                          </div>
                          <div className="mt-2 sm:flex sm:justify-between">
                            <div className="sm:flex">
                              <p className="flex items-center text-sm text-gray-500">
                                {complaint.description.substring(0, 100)}
                                {complaint.description.length > 100 ? "..." : ""}
                              </p>
                            </div>
                            <div className="flex items-center mt-2 sm:mt-0">
                              <p className="text-sm text-gray-500">
                                {complaint.date}
                              </p>
                              <button
                                onClick={() => {
                                //   window.complaintDetailId = complaint.id;
                                  router.push(`/dashboard/complaints/${complaint.id}`);
                                }}
                                className="flex items-center px-2 py-1 ml-4 text-sm text-indigo-600 hover:text-indigo-900"
                              >
                                View Details
                                <ChevronRight className="w-4 h-4 ml-1" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex flex-col items-center justify-center p-8">
                  <div className="flex items-center justify-center w-12 h-12 mb-4 bg-indigo-100 rounded-full">
                    <Bell className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h3 className="mb-1 text-lg font-medium text-gray-900">No complaints found</h3>
                  <p className="text-gray-500">
                    {complaints.length === 0 
                      ? "You haven't submitted any complaints yet." 
                      : "No complaints match your current filters."}
                  </p>
                  <button
                    onClick={() => router.push('/dashboard/new-complaint')}
                    className="px-4 py-2 mt-4 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
                  >
                    Submit a New Complaint
                  </button>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    );
  }

export default StudentDashboard;