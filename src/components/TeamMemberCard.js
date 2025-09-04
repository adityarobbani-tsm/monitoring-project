import React from 'react';

const TeamMemberCard = ({ member }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md text-center">
      <div className="mx-auto bg-gray-200 rounded-full h-24 w-24 flex items-center justify-center mb-4">
        <span className="text-3xl text-gray-500">{member.name.charAt(0)}</span>
      </div>
      <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
      <p className="text-gray-500">{member.role}</p>
    </div>
  );
};

export default TeamMemberCard;
