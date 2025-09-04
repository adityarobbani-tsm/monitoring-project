import React from 'react';

const SummaryCard = ({ title, value, colorClass = 'bg-blue-500' }) => {
  return (
    <div className={`p-4 rounded-lg shadow-md text-white ${colorClass}`}>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
};

export default SummaryCard;
