import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ComplaintForm from './ComplaintForm';

const StudentDashboard = () => {
  const [studentInfo, setStudentInfo] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [showComplaintForm, setShowComplaintForm] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if student is authenticated
    const isStudent = localStorage.getItem('studentAuth');
    const currentStudent = localStorage.getItem('currentStudent');
    
    if (!isStudent || !currentStudent) {
      navigate('/student');
      return;
    }

    setStudentInfo(JSON.parse(currentStudent));

    // Get complaints for this student from localStorage
    const allComplaints = JSON.parse(localStorage.getItem('complaints') || '[]');
    const studentComplaints = allComplaints.filter(
      complaint => complaint.studentId === JSON.parse(currentStudent).studentId
    );
    setComplaints(studentComplaints);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('studentAuth');
    localStorage.removeItem('currentStudent');
    navigate('/student');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Resolved':
        return 'bg-green-100 text-green-800';
      case 'In Progress':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-red-100 text-red-800';
    }
  };

  const handleComplaintSubmit = (newComplaint) => {
    // Get all existing complaints
    const existingComplaints = JSON.parse(localStorage.getItem('complaints') || '[]');
    
    // Add new complaint with student info
    const complaintToAdd = {
      ...newComplaint,
      id: Date.now(), // Simple way to generate unique ID
      studentName: studentInfo.name,
      studentId: studentInfo.studentId,
      dateSubmitted: new Date().toISOString().split('T')[0],
      status: 'Pending'
    };

    // Update localStorage and state
    const updatedComplaints = [...existingComplaints, complaintToAdd];
    localStorage.setItem('complaints', JSON.stringify(updatedComplaints));
    
    // Update local state with only this student's complaints
    setComplaints([...complaints, complaintToAdd]);
    setShowComplaintForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
              {studentInfo && (
                <span className="ml-4 text-sm text-gray-500">
                  Welcome, {studentInfo.name} | Class: {studentInfo.class}
                </span>
              )}
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowComplaintForm(true)}
                className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
              >
                New Complaint
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {showComplaintForm ? (
          <div className="px-4 py-6 sm:px-0">
            <div className="bg-white shadow sm:rounded-lg">
              <ComplaintForm 
                onSubmit={handleComplaintSubmit}
                onCancel={() => setShowComplaintForm(false)}
              />
            </div>
          </div>
        ) : (
          <div className="px-4 py-6 sm:px-0">
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
              <div className="px-4 py-5 sm:px-6">
                <h2 className="text-lg leading-6 font-medium text-gray-900">
                  Your Complaints
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-gray-500">
                  Total complaints: {complaints.length}
                </p>
              </div>
              {complaints.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Complaint Type
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Description
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date Submitted
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {complaints.map((complaint) => (
                        <tr key={complaint.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {complaint.complaintType}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500">
                            {complaint.description}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(complaint.status)}`}>
                              {complaint.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {complaint.dateSubmitted}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No complaints submitted yet
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default StudentDashboard;