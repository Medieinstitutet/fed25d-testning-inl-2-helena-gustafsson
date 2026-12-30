import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, test, vi } from 'vitest';
import TaskList from '../components/TaskList';
import type { Task } from '../types/taskTypes';

describe('TaskList', () => {
  // 1. Define fake data
  const mockTasks: Task[] = [
    {
      id: '1',
      title: 'Skriva integrationstester för TaskList',
      category: 'School',
      status: 'In Progress',
      rating: 3,
      notes: 'Mockad fetch',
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

  test('shows a list of tasks after loading', async () => {
    // 2. Mock the fetch function
    vi.spyOn(globalThis, 'fetch').mockImplementation(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockTasks),
      } as Response)
    );

    // 3. Render the component (inside a router, because TaskItem uses Link)
    render(
      <MemoryRouter>
        <TaskList category="" status="" priority="" />
      </MemoryRouter>
    );

    // 4. Verify the initial loading message
    expect(screen.getByText(/Loading tasks.../i)).toBeInTheDocument();

    // 5. Wait until the data is fetched
    await waitFor(() => {
      expect(screen.queryByText(/Loading tasks.../i)).not.toBeInTheDocument();
      expect(screen.getByText('Skriva integrationstester för TaskList')).toBeInTheDocument();
      expect(screen.getByText('Köpa kattmat')).toBeInTheDocument();
    });
  });

  test('shows an error message when the server responds with 500', async () => {
    // Stub fetch with a server error
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: () => Promise.resolve({ message: 'Internal Server Error' }),
    } as Response);

    render(
      <MemoryRouter>
        <TaskList category="" status="" priority="" />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Could not load tasks/i)).toBeInTheDocument();
    });
  });
});
