import React from 'react';
import SummaryCard from '../components/SummaryCard';

const Dashboard = ({ projects }) => {
  const totalProjects = projects.length;
  const activeProjects = projects.filter(p => p.status === 'Active').length;
  const completedProjects = projects.filter(p => p.status === 'Completed').length;
  const overdueProjects = projects.filter(p => p.status === 'Overdue').length;

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <SummaryCard title="Total Projects" value={totalProjects} colorClass="bg-blue-500" />
        <SummaryCard title="Active Projects" value={activeProjects} colorClass="bg-green-500" />
        <SummaryCard title="Completed Projects" value={completedProjects} colorClass="bg-purple-500" />
        <SummaryCard title="Overdue Projects" value={overdueProjects} colorClass="bg-red-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Progress Chart Placeholder */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">Overall Progress</h3>
          <div className="flex items-center justify-center h-64 bg-gray-100 rounded-lg">
            <p className="text-gray-500">Chart will be here</p>
          </div>
        </div>

        {/* Global Progress Bar Placeholder */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">Global Progress</h3>
          <div className="space-y-4">
            <p className="text-gray-600">Overall progress of all projects</p>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div className="bg-blue-600 h-4 rounded-full" style={{ width: '70%' }}></div>
            </div>
            <p className="text-right text-gray-600">70%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
