import type { Task } from '../types/taskTypes';
import { PRIORITIES } from '../data/taskOptions';

// Keep only tasks that match the selected category, status and priority
export const filterTasks = (tasks: Task[], category: string, status: string, priority: string) =>
  tasks.filter((task) => {
    const matchesCategoryFilter =
      !category || category === 'All categories' || task.category === category;
    const matchesStatusFilter = !status || status === 'All statuses' || task.status === status;

    const selectedPriorityNumber = PRIORITIES[priority as keyof typeof PRIORITIES] || 0;

    const matchesPriorityFilter =
      !priority || priority === 'All priorities' || task.rating === selectedPriorityNumber;

    return matchesCategoryFilter && matchesStatusFilter && matchesPriorityFilter;
  });
