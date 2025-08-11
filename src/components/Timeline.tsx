import React from 'react';

interface TimelineEvent {
  title: string;
  date: string;
  description: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <div className="relative">
      <div className="border-l-2 border-indigo-500">
        {events.map((event, index) => (
          <div key={index} className="mb-8 ml-4">
            <div className="absolute w-3 h-3 bg-indigo-500 rounded-full -left-1.5 border border-white"></div>
            <div className="mt-1">
              <h4 className="font-semibold text-lg">{event.title}</h4>
              <time className="block mb-2 text-sm text-gray-600">{event.date}</time>
              <p className="text-gray-700">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
