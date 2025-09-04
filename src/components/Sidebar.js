import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="flex flex-col h-full">
      <div className="p-4 text-2xl font-bold">
        ProjectMonitor
      </div>
      <nav className="flex-1 px-2 py-4 space-y-2">
        <Link to="/" className="block px-4 py-2 rounded hover:bg-gray-700">Dashboard</Link>
        <Link to="/projects" className="block px-4 py-2 rounded hover:bg-gray-700">Projects</Link>
        <Link to="/team" className="block px-4 py-2 rounded hover:bg-gray-700">Team</Link>
      </nav>
    </div>
  );
};

export default Sidebar;
