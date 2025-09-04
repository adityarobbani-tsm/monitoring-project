export const getProjectStatus = (project) => {
  if (project.status === 'Completed') return 'Completed';
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Normalize today's date
  const endDate = new Date(project.endDate);
  if (endDate < today) {
    return 'Overdue';
  }
  return project.status;
};
