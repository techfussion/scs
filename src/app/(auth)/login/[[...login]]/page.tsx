'use client'
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, X } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = (e: any) => {
    e.preventDefault();
    setError("");
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find((u: { email: string; password: string }) => u.email === email && u.password === password);
    
    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      router.push('/dashboard');
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-lg">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Student Complaint System</h1>
          <p className="mt-2 text-gray-600">Sign in to your account</p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          {error && <div className="p-3 text-sm text-red-500 bg-red-50 rounded-md">{error}</div>}
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          
          <div>
            <button
              type="submit"
              className="flex justify-center w-full px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Sign in
            </button>
          </div>
        </form>
        
        <div className="text-center">
          <button
            onClick={() => router.push("register")}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
          >
            Don't have an account? Register
          </button>
        </div>
        
        {/* Demo accounts info */}
        <div className="p-4 mt-4 text-sm bg-gray-50 rounded-md">
          <p className="font-medium text-gray-700">Demo Accounts:</p>
          <p className="text-gray-600">Student: student@example.com / password</p>
          <p className="text-gray-600">Admin: admin@example.com / password</p>
          <button 
            onClick={() => {
              // Initialize demo data if not present
              if (!localStorage.getItem("users")) {
                // Initialize users
                const users = [
                  {id: "s1", name: "John Student", email: "student@example.com", password: "password", role: "student", studentId: "STU001"},
                  {id: "a1", name: "Admin User", email: "admin@example.com", password: "password", role: "admin"}
                ];
                localStorage.setItem("users", JSON.stringify(users));
                
                // Initialize complaints
                const complaints = [
                  {
                    id: "c1",
                    studentId: "s1",
                    studentName: "John Student",
                    type: "Academic",
                    subject: "Incorrect grade calculation",
                    description: "My final exam score was not correctly added to my total grade.",
                    status: "Under Review",
                    date: "2025-04-01",
                    responses: [
                      {
                        id: "r1",
                        userId: "a1",
                        userName: "Admin User",
                        message: "We are looking into this issue",
                        date: "2025-04-05"
                      }
                    ]
                  },
                  {
                    id: "c2",
                    studentId: "s1",
                    studentName: "John Student",
                    type: "Infrastructure",
                    subject: "Faulty projector in Room 202",
                    description: "The projector in Room 202 has not been working for the past week",
                    status: "Resolved",
                    date: "2025-03-15",
                    responses: [
                      {
                        id: "r2",
                        userId: "a1",
                        userName: "Admin User",
                        message: "The projector has been replaced",
                        date: "2025-03-20"
                      }
                    ]
                  }
                ];
                localStorage.setItem("complaints", JSON.stringify(complaints));
              }
              alert("Demo accounts and data have been initialized!");
            }}
            className="w-full px-4 py-1 mt-2 text-xs font-medium text-gray-600 bg-gray-200 rounded hover:bg-gray-300"
          >
            Initialize Demo Data
          </button>
        </div>
      </div>
    </div>
  );
}