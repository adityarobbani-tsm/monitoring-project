import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import TaskList from '../components/TaskList';
import TaskModal from '../components/TaskModal';

const ProjectDetail = ({ projects, onAddTask, onUpdateTask, onDeleteTask }) => {
  const { id } = useParams();
  const projectId = parseInt(id);
  const project = projects.find(p => p.id === projectId);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  if (!project) {
    return <div>Project not found</div>;
  }

  const handleOpenModal = () => {
    setTaskToEdit(null);
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setTaskToEdit(null);
  };

  const handleEditClick = (task) => {
    setTaskToEdit(task);
    setIsModalVisible(true);
  };

  const handleDeleteClick = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDeleteTask(projectId, taskId);
    }
  };

  const handleSaveTask = (taskData) => {
    if (taskToEdit) {
      onUpdateTask(projectId, { ...taskToEdit, ...taskData });
    } else {
      onAddTask(projectId, taskData);
    }
    handleCloseModal();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">{project.name}</h2>
          <p className="text-gray-600">{project.description}</p>
        </div>
        <button
          onClick={handleOpenModal}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
        >
          Add Task
        </button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">Tasks</h3>
        <TaskList
          tasks={project.tasks}
          onEdit={handleEditClick}
          onDelete={handleDeleteClick}
        />
      </div>

      <TaskModal
        isVisible={isModalVisible}
        onClose={handleCloseModal}
        onSave={handleSaveTask}
        taskToEdit={taskToEdit}
      />
    </div>
  );
};

export default ProjectDetail;
