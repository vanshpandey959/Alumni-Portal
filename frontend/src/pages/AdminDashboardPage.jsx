import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, Title, Tooltip, Legend, ArcElement,
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';
import {
  FiUsers, FiBriefcase, FiFileText, FiCalendar,
  FiUserCheck, FiUserX, FiTrash2, FiSearch, FiToggleLeft, FiToggleRight,
} from 'react-icons/fi';
import { fetchAdminStats, fetchAllUsers, deleteUser, toggleUserStatus } from '../redux/slices/adminSlice';
import Spinner from '../components/common/Spinner';
import Avatar from '../components/common/Avatar';
import ConfirmDialog from '../components/common/ConfirmDialog';
import { formatDate, getRoleBadgeClass } from '../utils/helpers';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend, ArcElement);

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="card flex items-center gap-4">
    <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center flex-shrink-0`}>
      <Icon className="text-white" size={22} />
    </div>
    <div>
      <p className="text-2xl font-bold text-gray-900">{value ?? '—'}</p>
      <p className="text-sm text-gray-500">{label}</p>
    </div>
  </div>
);

const chartOptions = (title) => ({
  responsive: true,
  plugins: { legend: { display: false }, title: { display: true, text: title, font: { size: 13 } } },
  scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
});

const AdminDashboardPage = () => {
  const dispatch = useDispatch();
  const { stats, charts, users, loading } = useSelector((state) => state.admin);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [confirmUser, setConfirmUser] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    dispatch(fetchAdminStats());
  }, [dispatch]);

  useEffect(() => {
    if (activeTab === 'users') {
      const params = {};
      if (search) params.search = search;
      if (roleFilter) params.role = roleFilter;
      dispatch(fetchAllUsers(params));
    }
  }, [dispatch, activeTab, search, roleFilter]);

  // Chart data
  const usersChartData = {
    labels: charts?.usersGrowth?.map((d) => d._id) || [],
    datasets: [{ data: charts?.usersGrowth?.map((d) => d.count) || [], backgroundColor: '#3b82f6', borderRadius: 6 }],
  };
  const postsChartData = {
    labels: charts?.postsPerDay?.map((d) => d._id) || [],
    datasets: [{
      data: charts?.postsPerDay?.map((d) => d.count) || [],
      borderColor: '#8b5cf6', backgroundColor: 'rgba(139,92,246,0.1)',
      fill: true, tension: 0.4, pointRadius: 4,
    }],
  };
  const jobsChartData = {
    labels: charts?.jobsPerMonth?.map((d) => d._id) || [],
    datasets: [{ data: charts?.jobsPerMonth?.map((d) => d.count) || [], backgroundColor: '#10b981', borderRadius: 6 }],
  };

  if (loading && !stats) return <Spinner fullScreen />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-sm text-gray-500">Platform overview and management</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        {['overview', 'users'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium capitalize transition-colors border-b-2 -mb-px ${
              activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab === 'overview' ? '📊 Overview' : '👥 Manage Users'}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <>
          {/* Stat cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard icon={FiUsers} label="Total Students" value={stats?.totalStudents} color="bg-green-500" />
            <StatCard icon={FiUserCheck} label="Total Alumni" value={stats?.totalAlumni} color="bg-blue-500" />
            <StatCard icon={FiFileText} label="Total Posts" value={stats?.totalPosts} color="bg-purple-500" />
            <StatCard icon={FiBriefcase} label="Total Jobs" value={stats?.totalJobs} color="bg-orange-500" />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="card">
              <Bar data={usersChartData} options={chartOptions('User Growth (Monthly)')} />
            </div>
            <div className="card">
              <Line data={postsChartData} options={chartOptions('Posts Per Day (Last 7 Days)')} />
            </div>
            <div className="card lg:col-span-2 max-w-lg">
              <Bar data={jobsChartData} options={chartOptions('Jobs Posted Per Month')} />
            </div>
          </div>
        </>
      )}

      {activeTab === 'users' && (
        <div className="space-y-4">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search users..."
                className="input-field pl-9"
              />
            </div>
            <div className="flex gap-2">
              {['', 'student', 'alumni'].map((r) => (
                <button
                  key={r}
                  onClick={() => setRoleFilter(r)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                    roleFilter === r ? 'bg-blue-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {r || 'All'}
                </button>
              ))}
            </div>
          </div>

          {/* Users table */}
          <div className="card overflow-hidden p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">User</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Role</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600 hidden md:table-cell">Joined</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
                    <th className="text-right px-4 py-3 font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {users.map((u) => (
                    <tr key={u._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <Avatar user={u} size="sm" />
                          <div>
                            <p className="font-medium text-gray-900">{u.name}</p>
                            <p className="text-xs text-gray-400">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`badge ${getRoleBadgeClass(u.role)}`}>{u.role}</span>
                      </td>
                      <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{formatDate(u.createdAt)}</td>
                      <td className="px-4 py-3">
                        <span className={`badge ${u.isActive ? 'badge-green' : 'bg-red-100 text-red-700'}`}>
                          {u.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => dispatch(toggleUserStatus(u._id))}
                            title={u.isActive ? 'Deactivate' : 'Activate'}
                            className={`p-1.5 rounded-lg transition-colors ${
                              u.isActive
                                ? 'text-green-600 hover:bg-green-50'
                                : 'text-gray-400 hover:bg-gray-100'
                            }`}
                          >
                            {u.isActive ? <FiToggleRight size={18} /> : <FiToggleLeft size={18} />}
                          </button>
                          {u.role !== 'admin' && (
                            <button
                              onClick={() => setConfirmUser(u)}
                              className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <FiTrash2 size={15} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr>
                      <td colSpan={5} className="text-center py-12 text-gray-400">No users found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={!!confirmUser}
        onClose={() => setConfirmUser(null)}
        onConfirm={async () => {
          await dispatch(deleteUser(confirmUser._id));
          setConfirmUser(null);
        }}
        title="Delete User"
        message={`Are you sure you want to delete "${confirmUser?.name}"? All their data will be removed.`}
      />
    </div>
  );
};

export default AdminDashboardPage;