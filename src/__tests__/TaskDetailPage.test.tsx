import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { describe, expect, test, vi } from 'vitest';
import TaskDetailPage from '../pages/TaskDetailPage';
import type { Task } from '../types/taskTypes';

describe('TaskDetailPage', () => {
  // 1. Define the stub data (one task)
  const mockTask: Task = {
    id: '1',
    title: 'Skriva integrationstest för TaskDetailPage',
    category: 'School',
    status: 'In Progress',
    rating: 2,
    notes: 'Stubbad fetch',
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z',
  };

  test('shows one task after loading', async () => {
    // 2. Stub the fetch function
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockTask),
    } as Response);

    // 3. Render the page at /tasks/1 (the route gives useParams the id)
    render(
      <MemoryRouter initialEntries={['/tasks/1']}>
        <Routes>
          <Route path="tasks/:id" element={<TaskDetailPage />} />
        </Routes>
      </MemoryRouter>
    );

    // 4. Verify the initial loading message
    expect(screen.getByText(/Loading task.../i)).toBeInTheDocument();

    // 5. Wait until the task is shown
    await waitFor(() => {
      expect(screen.getByText('Skriva integrationstest för TaskDetailPage')).toBeInTheDocument();
      expect(screen.getByText('School')).toBeInTheDocument();
      expect(screen.getByText('In Progress')).toBeInTheDocument();
      expect(screen.getByText('Medium')).toBeInTheDocument();
      expect(screen.getByText('Stubbad fetch')).toBeInTheDocument();
    });

    // 6. Verify that fetch was called with the right address
    expect(globalThis.fetch).toHaveBeenCalledWith(
      'https://shelf-api-mu.vercel.app/api/helena/items/1'
    );
  });
});
