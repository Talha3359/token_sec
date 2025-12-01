'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiLogOut, FiUsers, FiDollarSign, FiShoppingBag, FiActivity } from 'react-icons/fi';

// Mock Data
const mockUsers = [
    { id: 'USR-001', name: 'John Doe', email: 'john@example.com', product: 'Tokenized Real Estate', amount: '$50,000', date: '2024-11-28', status: 'Completed' },
    { id: 'USR-002', name: 'Alice Smith', email: 'alice@company.com', product: 'T-REX Platform', amount: '$12,000', date: '2024-11-27', status: 'Processing' },
    { id: 'USR-003', name: 'Bob Johnson', email: 'bob@investor.org', product: 'Tokenized Debt', amount: '$100,000', date: '2024-11-25', status: 'Completed' },
    { id: 'USR-004', name: 'Sarah Wilson', email: 'sarah@tech.io', product: 'T-REX Engine', amount: '$5,000', date: '2024-11-24', status: 'Active' },
    { id: 'USR-005', name: 'Michael Brown', email: 'michael@fund.net', product: 'Tokenized Funds', amount: '$250,000', date: '2024-11-20', status: 'Pending' },
];

export default function AdminDashboard() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredUsers = mockUsers.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg z-10 hidden md:block">
                <div className="h-full flex flex-col">
                    <div className="h-16 flex items-center justify-center border-b border-gray-200 space-x-3">
                        <img
                            src="/admin-logo.png"
                            alt="Admin Portal"
                            className="h-10 w-10"
                        />
                        <h1 className="text-2xl font-bold text-primary-600">TokenSec Admin</h1>
                    </div>
                    <nav className="flex-1 px-4 py-6 space-y-2">
                        <a href="#" className="flex items-center px-4 py-3 text-gray-700 bg-gray-100 rounded-lg">
                            <FiActivity className="w-5 h-5 mr-3" />
                            Dashboard
                        </a>
                        <a href="#" className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                            <FiUsers className="w-5 h-5 mr-3" />
                            Users
                        </a>
                        <a href="#" className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                            <FiShoppingBag className="w-5 h-5 mr-3" />
                            Products
                        </a>
                        <a href="#" className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                            <FiDollarSign className="w-5 h-5 mr-3" />
                            Transactions
                        </a>
                    </nav>
                    <div className="p-4 border-t border-gray-200">
                        <Link href="/admin/login" className="flex items-center px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors w-full">
                            <FiLogOut className="w-5 h-5 mr-3" />
                            Sign Out
                        </Link>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="md:ml-64 p-8">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
                        <div className="flex items-center space-x-4">
                            <div className="text-sm text-gray-500">Welcome, Admin</div>
                            <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold">
                                A
                            </div>
                        </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                            <div className="text-sm text-gray-500 mb-2">Total Revenue</div>
                            <div className="text-2xl font-bold text-gray-900">$417,000</div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                            <div className="text-sm text-gray-500 mb-2">Active Users</div>
                            <div className="text-2xl font-bold text-gray-900">1,234</div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                            <div className="text-sm text-gray-500 mb-2">New Orders</div>
                            <div className="text-2xl font-bold text-gray-900">45</div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                            <div className="text-sm text-gray-500 mb-2">Pending Tasks</div>
                            <div className="text-2xl font-bold text-gray-900">12</div>
                        </div>
                    </div>

                    {/* Recent Orders Table */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                            <h3 className="text-lg font-semibold text-gray-900">Recent Purchases</h3>
                            <input
                                type="text"
                                placeholder="Search users..."
                                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">User ID</th>
                                        <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                        <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                        <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                                        <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                        <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                        <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {filteredUsers.map((user) => (
                                        <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 text-sm font-medium text-gray-900">{user.id}</td>
                                            <td className="px-6 py-4 text-sm text-gray-500">{user.name}</td>
                                            <td className="px-6 py-4 text-sm text-gray-500">{user.email}</td>
                                            <td className="px-6 py-4 text-sm text-gray-500">{user.product}</td>
                                            <td className="px-6 py-4 text-sm text-gray-900 font-medium">{user.amount}</td>
                                            <td className="px-6 py-4 text-sm text-gray-500">{user.date}</td>
                                            <td className="px-6 py-4 text-sm">
                                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${user.status === 'Completed' ? 'bg-green-100 text-green-800' :
                                                    user.status === 'Processing' ? 'bg-blue-100 text-blue-800' :
                                                        user.status === 'Active' ? 'bg-purple-100 text-purple-800' :
                                                            'bg-yellow-100 text-yellow-800'
                                                    }`}>
                                                    {user.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
