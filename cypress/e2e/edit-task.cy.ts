describe('Edit task', () => {
  beforeEach(() => {
    cy.deleteE2ETasks();
  });

  it('edits a task and shows the new title on the detail page', () => {
    const newTitle = '[E2E] Inhandla julklappar (ändrad)';

    cy.createE2ETask('[E2E] Inhandla julklappar').then((task) => {
      cy.visit(`/tasks/${task.id}`);
    });

    cy.get('[data-cy="edit-task-btn"]').click();
    cy.get('[data-cy="task-title-input"]').clear().type(newTitle);
    cy.get('[data-cy="task-submit"]').click();

    cy.get('[data-cy="success-message"]').should('contain', 'Task updated successfully!');

    // The app waits before navigating back to the detail page
    cy.get('[data-cy="task-detail-title"]', { timeout: 10000 }).should('contain', newTitle);
  });
});
