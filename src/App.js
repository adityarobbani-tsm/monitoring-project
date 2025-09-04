import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Team from './pages/Team';
import ProjectDetail from './pages/ProjectDetail';
import { projects as initialProjects, teamMembers } from './data';

function App() {
  const [projects, setProjects] = useState(initialProjects);

  const handleAddProject = (newProject) => {
    setProjects(prevProjects => [
      ...prevProjects,
      { ...newProject, id: Date.now(), progress: 0, status: 'Active', tasks: [], team: [] }
    ]);
  };

  const handleDeleteProject = (projectId) => {
    setProjects(prevProjects => prevProjects.filter(p => p.id !== projectId));
  };

  const handleUpdateProject = (updatedProject) => {
    setProjects(prevProjects => prevProjects.map(p =>
      p.id === updatedProject.id ? updatedProject : p
    ));
  };

  const handleAddTask = (projectId, newTask) => {
    setProjects(prevProjects => prevProjects.map(p => {
      if (p.id === projectId) {
        const newTaskList = [...p.tasks, { ...newTask, id: Date.now(), status: 'To Do' }];
        return { ...p, tasks: newTaskList };
      }
      return p;
    }));
  };

  const handleUpdateTask = (projectId, updatedTask) => {
    setProjects(prevProjects => prevProjects.map(p => {
      if (p.id === projectId) {
        const newTaskList = p.tasks.map(t => t.id === updatedTask.id ? updatedTask : t);
        return { ...p, tasks: newTaskList };
      }
      return p;
    }));
  };

  const handleDeleteTask = (projectId, taskId) => {
    setProjects(prevProjects => prevProjects.map(p => {
      if (p.id === projectId) {
        const newTaskList = p.tasks.filter(t => t.id !== taskId);
        return { ...p, tasks: newTaskList };
      }
      return p;
    }));
  };

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard projects={projects} />} />
          <Route path="/projects" element={<Projects projects={projects} onAddProject={handleAddProject} onUpdateProject={handleUpdateProject} onDeleteProject={handleDeleteProject} />} />
          <Route
            path="/projects/:id"
            element={<ProjectDetail
              projects={projects}
              onAddTask={handleAddTask}
              onUpdateTask={handleUpdateTask}
              onDeleteTask={handleDeleteTask}
            />}
          />
          <Route path="/team" element={<Team teamMembers={teamMembers} />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
