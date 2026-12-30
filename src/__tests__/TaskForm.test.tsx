import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, test, vi } from 'vitest';
import TaskForm from '../components/TaskForm';

describe('TaskForm', () => {
  test('calls addTask with the form data when the form is submitted', async () => {
    // 1. Mock the addTask function
    const addTask = vi.fn().mockResolvedValue(true);

    // 2. Render the form (inside a router, because TaskForm uses useNavigate)
    render(
      <MemoryRouter>
        <TaskForm addTask={addTask} />
      </MemoryRouter>
    );

    // 3. Fill in the form
    fireEvent.change(screen.getByLabelText(/Add a new task/i), {
      target: { value: 'Skriva integrationstest för TaskForm' },
    });
    fireEvent.change(screen.getByLabelText(/Select a category/i), {
      target: { value: 'School' },
    });
    fireEvent.change(screen.getByLabelText(/Status/i), { target: { value: 'In Progress' } });
    fireEvent.change(screen.getByLabelText(/Priority/i), { target: { value: 'High' } });
    fireEvent.change(screen.getByLabelText(/Notes/i), {
      target: { value: 'Mockad funktion med vi.fn()' },
    });

    // 4. Submit the form
    fireEvent.click(screen.getByRole('button', { name: 'Add Task' }));

    // 5. Verify that addTask was called once with the form data
    await waitFor(() => {
      expect(addTask).toHaveBeenCalledTimes(1);
      expect(addTask).toHaveBeenCalledWith(
        'Skriva integrationstest för TaskForm',
        'School',
        'In Progress',
        'High',
        '',
        'Mockad funktion med vi.fn()'
      );
    });
  });
});
