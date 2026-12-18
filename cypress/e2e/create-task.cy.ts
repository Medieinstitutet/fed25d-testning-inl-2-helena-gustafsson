describe('Create task', () => {
  beforeEach(() => {
    cy.deleteE2ETasks();
  });

  it('creates a task and shows it on the detail page', () => {
    const title = '[E2E] Inhandla julklappar';

    cy.visit('/');
    cy.get('[data-cy="create-task-btn"]').click();

    cy.get('[data-cy="task-title-input"]').type(title);
    cy.get('[data-cy="categories"]').select('Family');
    cy.get('[data-cy="status"]').select('In Progress');
    cy.get('[data-cy="priority"]').select('High');
    cy.get('[data-cy="task-notes-input"]').type('Created by Cypress');
    cy.get('[data-cy="task-submit"]').click();

    cy.get('[data-cy="success-message"]').should('contain', 'Task added successfully!');

    // The app waits 3 s before navigating, so allow extra time here
    cy.get('[data-cy="task-detail-title"]', { timeout: 10000 }).should('contain', title);
  });
});
