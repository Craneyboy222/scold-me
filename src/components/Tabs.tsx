import React, { useState } from 'react';
import 'tailwindcss/tailwind.css';

type Tab = {
  label: string;
  content: React.ReactNode;
};

type TabsProps = {
  tabs: Tab[];
  className?: string;
};

const Tabs: React.FC<TabsProps> = ({ tabs, className }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className={className} role="tablist" aria-label="Tabs Navigation">
      <div className="flex border-b">
        {tabs.map((tab, index) => (
          <button
            key={index}
            className={`px-4 py-2 focus:outline-none ${activeTab === index ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-700'}`}
            onClick={() => setActiveTab(index)}
            role="tab"
            aria-selected={activeTab === index}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="p-4">
        {tabs[activeTab].content}
      </div>
    </div>
  );
};

export default Tabs;