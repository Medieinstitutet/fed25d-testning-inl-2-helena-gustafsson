import { describe, expect, test } from 'vitest';
import { filterTasks } from '../utils/filterTasks';
import type { Task } from '../types/taskTypes';

// Arrange: shared test data, two fake tasks used by every test in this file
const tasks: Task[] = [
  {
    id: '1',
    title: 'Skriva enhetstester för filterTasks',
    category: 'School',
    status: 'In Progress',
    rating: 3,
    notes: 'Normalfall och gränsfall',
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z',
  },
  {
    id: '2',
    title: 'Köpa kattmat',
    category: 'Cats',
    status: 'Not Started',
    rating: 1,
    notes: 'Torrfoder',
    createdAt: '2026-12-02T10:00:00.000Z',
    updatedAt: '2026-12-02T10:00:00.000Z',
  },
];

describe('filterTasks', () => {
  test('returns only tasks in the selected category', () => {
    // Arrange
    const category = 'School';
    // Act
    const result = filterTasks(tasks, category, 'All statuses', 'All priorities');
    // Assert
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('Skriva enhetstester för filterTasks');
  });

  test('returns all tasks when every filter is set to All', () => {
    // Arrange
    const category = 'All categories';
    // Act
    const result = filterTasks(tasks, category, 'All statuses', 'All priorities');
    // Assert
    expect(result).toEqual(tasks);
  });

  test('returns an empty list when there are no tasks', () => {
    // Arrange
    const emptyList: Task[] = [];
    // Act
    const result = filterTasks(emptyList, 'School', 'All statuses', 'All priorities');
    // Assert
    expect(result).toEqual([]);
  });
});
