import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

 const Dashboard = () => {
  let navigate = useNavigate()
  useEffect(()=>{
   if(localStorage.getItem("isLogin") != "true"){
   navigate("/")
   }
  },[])
  // State for mobile menu toggle
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Static list of users for the .map method
  const users = [
    { id: 1, name: 'Emma Johnson', email: 'emma.johnson@example.com', role: 'Admin', status: 'Active', lastActive: '2025-05-09' },
    { id: 2, name: 'Liam Smith', email: 'liam.smith@example.com', role: 'Editor', status: 'Active', lastActive: '2025-05-08' },
    { id: 3, name: 'Olivia Williams', email: 'olivia.williams@example.com', role: 'Viewer', status: 'Inactive', lastActive: '2025-04-30' },
    { id: 4, name: 'Noah Brown', email: 'noah.brown@example.com', role: 'Editor', status: 'Active', lastActive: '2025-05-09' },
    { id: 5, name: 'Ava Jones', email: 'ava.jones@example.com', role: 'Viewer', status: 'Pending', lastActive: '2025-05-07' },
    { id: 6, name: 'Mason Garcia', email: 'mason.garcia@example.com', role: 'Moderator', status: 'Active', lastActive: '2025-05-09' },
  ];

  // Overview stats data
  const stats = [
    { title: 'Total Users', value: '1,284', change: '+12%', icon: '👥', color: 'bg-blue-500' },
    { title: 'Active Sessions', value: '347', change: '+5%', icon: '🟢', color: 'bg-green-500' },
    { title: 'Monthly Revenue', value: '$12,426', change: '+18%', icon: '💰', color: 'bg-purple-500' },
    { title: 'Pending Tasks', value: '23', change: '-3%', icon: '📋', color: 'bg-orange-500' },
  ];

  const handleLogout = () => {
    // Add your logout logic here (clear tokens, redirect, etc.)
    console.log('Logging out...');
    localStorage.setItem("isLogin",false)
    toast("Logout successfully!",{type:"success"})
    setTimeout(()=>{
      navigate("/");
    },2000)
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* ========== RESPONSIVE NAVBAR ========== */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo Section */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="font-bold text-xl text-gray-800 hidden sm:block">AdminHub</span>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-6">

              <button 
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition duration-200 font-medium shadow-sm"
              >
                Logout
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:text-gray-900 focus:outline-none"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 py-3 px-4 space-y-2 shadow-lg">
            <button 
              onClick={() => { handleHome(); setIsMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition duration-150"
            >
              Home
            </button>
            <button 
              onClick={() => { handleLogout(); setIsMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 text-white bg-red-500 hover:bg-red-600 rounded-lg transition duration-150"
            >
              Logout
            </button>
          </div>
        )}
      </nav>

      {/* ========== MAIN CONTENT ========== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Dashboard Overview</h1>
          <p className="text-gray-500 mt-1">Welcome back, Admin! Here's what's happening today.</p>
        </div>

        {/* Stats Cards Grid - Overview Content Suitable for Admin */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm font-medium">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
                  </div>
                  <div className={`${stat.color} w-12 h-12 rounded-full flex items-center justify-center text-white text-xl`}>
                    {stat.icon}
                  </div>
                </div>
                <div className="mt-3">
                  <span className={`text-xs font-semibold ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change}
                  </span>
                  <span className="text-gray-500 text-xs ml-1">from last month</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity & Users List Section */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-lg font-semibold text-gray-800">User Management</h2>
            <p className="text-gray-500 text-sm">Static list of registered users (rendered with .map)</p>
          </div>
          
          {/* Responsive Table - Hidden on mobile, card view on mobile */}
          <div className="hidden md:block overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Active</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition duration-150">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center">
                          <span className="text-indigo-600 font-medium">
                            {user.name.charAt(0)}
                          </span>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{user.name}</div>
                          <div className="text-sm text-gray-500">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                        ${user.status === 'Active' ? 'bg-green-100 text-green-800' : 
                          user.status === 'Inactive' ? 'bg-red-100 text-red-800' : 
                          'bg-yellow-100 text-yellow-800'}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {user.lastActive}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <button className="text-indigo-600 hover:text-indigo-900 mr-3">Edit</button>
                      <button className="text-red-600 hover:text-red-900">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View for Users List */}
          <div className="block md:hidden divide-y divide-gray-200">
            {users.map((user) => (
              <div key={user.id} className="p-4 hover:bg-gray-50 transition duration-150">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center">
                      <span className="text-indigo-600 font-medium">{user.name.charAt(0)}</span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{user.name}</div>
                      <div className="text-sm text-gray-500">{user.email}</div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="text-indigo-600 hover:text-indigo-800 text-sm">Edit</button>
                    <button className="text-red-600 hover:text-red-800 text-sm">Delete</button>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800">{user.role}</span>
                  <span className={`px-2 py-1 text-xs rounded-full 
                    ${user.status === 'Active' ? 'bg-green-100 text-green-800' : 
                      user.status === 'Inactive' ? 'bg-red-100 text-red-800' : 
                      'bg-yellow-100 text-yellow-800'}`}>
                    {user.status}
                  </span>
                  <span className="text-xs text-gray-500">Last: {user.lastActive}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Admin Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-md p-5">
            <h3 className="font-semibold text-gray-800 mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-2 bg-gray-50 hover:bg-indigo-50 rounded-lg transition">➕ Add New User</button>
              <button className="w-full text-left px-4 py-2 bg-gray-50 hover:bg-indigo-50 rounded-lg transition">📊 Generate Report</button>
              <button className="w-full text-left px-4 py-2 bg-gray-50 hover:bg-indigo-50 rounded-lg transition">⚙️ System Settings</button>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-5">
            <h3 className="font-semibold text-gray-800 mb-3">System Health</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-1">Storage Usage</div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-indigo-600 h-2 rounded-full w-3/4"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-1">API Response Time</div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full w-1/2"></div>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-2">All systems operational</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;