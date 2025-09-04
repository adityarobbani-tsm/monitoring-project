import React, { useState } from 'react';
import ProjectTable from '../components/ProjectTable';
import ProjectModal from '../components/ProjectModal';
import { getProjectStatus } from '../utils';

const Projects = ({ projects, onAddProject, onUpdateProject, onDeleteProject }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [projectToEdit, setProjectToEdit] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const handleOpenModal = () => {
    setProjectToEdit(null);
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setProjectToEdit(null);
  };

  const handleEditClick = (project) => {
    setProjectToEdit(project);
    setIsModalVisible(true);
  };

  const handleSaveProject = (projectData) => {
    if (projectToEdit) {
      onUpdateProject({ ...projectToEdit, ...projectData });
    } else {
      onAddProject(projectData);
    }
    handleCloseModal();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Projects</h2>
        <button
          onClick={handleOpenModal}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
        >
          Add Project
        </button>
      </div>

      {/* Filters and Search */}
      <div className="mb-4 flex flex-col md:flex-row items-stretch md:items-center md:space-x-4 space-y-4 md:space-y-0">
        <input
          type="text"
          placeholder="Search by project name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/3 px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Completed">Completed</option>
          <option value="Overdue">Overdue</option>
          <option value="Pending">Pending</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <ProjectTable
          projects={projects.filter(p => {
            const actualStatus = getProjectStatus(p);
          const statusMatch = statusFilter === 'All' || actualStatus === statusFilter;
          const searchMatch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
          return statusMatch && searchMatch;
        })}
        onEdit={handleEditClick}
        onDelete={onDeleteProject}
      />
      </div>

      <ProjectModal
        isVisible={isModalVisible}
        onClose={handleCloseModal}
        onSave={handleSaveProject}
        projectToEdit={projectToEdit}
      />
    </div>
  );
};

export default Projects;
