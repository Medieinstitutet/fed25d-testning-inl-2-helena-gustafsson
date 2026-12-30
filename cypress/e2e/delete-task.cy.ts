describe('Delete task', () => {
  beforeEach(() => {
    cy.deleteE2ETasks();
  });

  it('deletes a task from the detail page and removes it from the list', () => {
    const title = '[E2E] Ta fram julgranen';

    cy.createE2ETask(title).then((task) => {
      cy.visit(`/tasks/${task.id}`);

      cy.get('[data-cy="delete-task-btn"]').click();
      cy.get('[data-cy="delete-confirm-btn"]').click();

      cy.get('[data-cy="delete-success-message"]').should('contain', 'Task deleted successfully!');

      // The app waits before navigating back to the task list
      cy.location('pathname', { timeout: 10000 }).should('eq', '/');

      // Verify via the API so the test can't pass just because the list hasn't loaded yet
      cy.request('GET', 'https://shelf-api-mu.vercel.app/api/helena/items').then(({ body }) => {
        const ids = body.map((item: { id: string }) => item.id);
        expect(ids).to.not.include(task.id);
      });
      cy.contains(title).should('not.exist');
    });
  });
});
