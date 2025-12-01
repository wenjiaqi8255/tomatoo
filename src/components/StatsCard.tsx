import React from 'react';

interface StatsCardProps {
  title: string;
  stats: Array<{
    label: string;
    value: string;
  }>;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, stats }) => {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
      <div className="space-y-3">
        {stats.map((stat, index) => (
          <div key={index} className="flex justify-between items-center">
            <span className="text-gray-600">{stat.label}</span>
            <span className="font-semibold text-gray-800">{stat.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsCard;