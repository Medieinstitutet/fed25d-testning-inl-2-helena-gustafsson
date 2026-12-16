describe('Tasks page', () => {
  it('shows the start page', () => {
    cy.visit('/');
    cy.contains('h2', 'Tasks');
  });
});
