import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-100 p-4">
      <ul className="space-y-2">
        <li><Link to="/profile" className="block hover:bg-gray-200 p-2">Profile</Link></li>
        <li><Link to="/skills" className="block hover:bg-gray-200 p-2">Skills</Link></li>
        <li><Link to="/messages" className="block hover:bg-gray-200 p-2">Messages</Link></li>
        <li><Link to="/notifications" className="block hover:bg-gray-200 p-2">Notifications</Link></li>
      </ul>
    </aside>
  );
};

export default Sidebar;