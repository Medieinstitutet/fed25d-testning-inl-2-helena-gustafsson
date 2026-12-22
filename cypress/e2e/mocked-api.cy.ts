const API_URL = 'https://shelf-api-mu.vercel.app/api/helena/items';

describe('Mocked API', () => {
  it('shows the tasks from the fixture (success)', () => {
    // Mock the API: answer with the fixture instead of the real API
    cy.intercept('GET', API_URL, { fixture: 'tasks.json' }).as('getTasks');

    cy.visit('/');
    cy.wait('@getTasks');

    cy.get('[data-cy="task-list"] li').should('have.length', 3);
    cy.get('[data-cy="task-list"]').should('contain', '[E2E] Mocka API:et med cy.intercept');
  });

  it('shows an error message when the server fails (500)', () => {
    // Mock the API: answer with a server error
    cy.intercept('GET', API_URL, {
      statusCode: 500,
      body: { message: 'Server error' },
    }).as('getTasks');

    cy.visit('/');
    cy.wait('@getTasks');

    cy.get('[data-cy="tasks-error"]').should('contain', 'Could not load tasks: Server error');
    cy.get('[data-cy="task-list"] li').should('have.length', 0);
  });

  it('shows a message when there are no tasks (empty response)', () => {
    // Mock the API: answer with an empty list
    cy.intercept('GET', API_URL, { body: [] }).as('getTasks');

    cy.visit('/');
    cy.wait('@getTasks');

    cy.get('[data-cy="empty-message"]').should('contain', 'No tasks found.');
    cy.get('[data-cy="task-list"] li').should('have.length', 0);
  });

  it('shows a loading message while the API is slow (slow response)', () => {
    // Mock the API: answer with the fixture after a delay
    cy.intercept('GET', API_URL, { fixture: 'tasks.json', delay: 1000 }).as('getTasks');

    cy.visit('/');
    cy.get('[data-cy="loading-message"]').should('be.visible');

    cy.wait('@getTasks');

    cy.get('[data-cy="loading-message"]').should('not.exist');
    cy.get('[data-cy="task-list"] li').should('have.length', 3);
  });
});
