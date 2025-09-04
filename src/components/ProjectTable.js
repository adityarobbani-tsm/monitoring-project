import React from 'react';
import { Link } from 'react-router-dom';
import { getProjectStatus } from '../utils';

const ProjectTable = ({ projects, onEdit, onDelete }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Active':
        return 'bg-blue-100 text-blue-800';
      case 'Overdue':
        return 'bg-red-100 text-red-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <table className="min-w-full leading-normal">
        <thead>
          <tr>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Project Name
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Timeline
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Status
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Progress
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project.id}>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                <Link to={`/projects/${project.id}`} className="text-gray-900 hover:text-blue-600 whitespace-no-wrap">
                  {project.name}
                </Link>
              </td>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                <p className="text-gray-900 whitespace-no-wrap">{project.startDate} - {project.endDate}</p>
              </td>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                {(() => {
                  const status = getProjectStatus(project);
                  return (
                    <span className={`relative inline-block px-3 py-1 font-semibold leading-tight rounded-full ${getStatusClass(status)}`}>
                      <span aria-hidden className="absolute inset-0 opacity-50 rounded-full"></span>
                      <span className="relative">{status}</span>
                    </span>
                  );
                })()}
              </td>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  {(project.tasks && project.tasks.length > 0) ?
                    (() => {
                      const completedTasks = project.tasks.filter(t => t.status === 'Done').length;
                      const progress = Math.round((completedTasks / project.tasks.length) * 100);
                      return <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>;
                    })()
                    : <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '0%' }}></div>
                  }
                </div>
              </td>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                <button onClick={() => onEdit(project)} className="text-indigo-600 hover:text-indigo-900">Edit</button>
                <button
                  onClick={() => {
                    if (window.confirm('Are you sure you want to delete this project?')) {
                      onDelete(project.id);
                    }
                  }}
                  className="text-red-600 hover:text-red-900 ml-4"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProjectTable;
