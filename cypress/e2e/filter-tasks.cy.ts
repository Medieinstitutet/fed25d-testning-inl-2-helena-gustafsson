describe('Filter tasks', () => {
  beforeEach(() => {
    cy.deleteE2ETasks();
  });

  it('shows only tasks in the selected category', () => {
    const schoolTask = '[E2E] Köra E2E-tester';
    const catTask = '[E2E] Mata katterna';

    cy.createE2ETask(schoolTask, 'School');
    cy.createE2ETask(catTask, 'Cats');

    cy.visit('/');

    // Both tasks are shown before filtering
    cy.contains(schoolTask).should('be.visible');
    cy.contains(catTask).should('be.visible');

    cy.get('[data-cy="category-dropdown"]').select('School');

    cy.contains(schoolTask).should('be.visible');
    cy.contains(catTask).should('not.exist');
  });
});
