describe('Create task – empty form', () => {
  it('shows an error under every required field and does not save', () => {
    cy.visit('/tasks/new');
    cy.get('[data-cy="task-submit"]').click();

    cy.get('[data-cy="title-error"]').should('contain', 'Title is required.');
    cy.get('[data-cy="category-error"]').should('contain', 'Please choose a category.');
    cy.get('[data-cy="status-error"]').should('contain', 'Please choose a status.');
    cy.get('[data-cy="priority-error"]').should('contain', 'Please choose a priority.');
    cy.get('[data-cy="notes-error"]').should('contain', 'Notes are required.');

    // The form must not be submitted, so the app stays on the form page
    cy.location('pathname').should('eq', '/tasks/new');
  });
});
