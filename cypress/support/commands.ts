/// <reference types="cypress" />
// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//
// declare global {
//   namespace Cypress {
//     interface Chainable {
//       login(email: string, password: string): Chainable<void>
//       drag(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       dismiss(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       visit(originalFn: CommandOriginalFn, url: string, options: Partial<VisitOptions>): Chainable<Element>
//     }
//   }
// }

const API_URL = 'https://shelf-api-mu.vercel.app/api/helena/items';

type ApiTask = { id: string; title: string };

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      deleteE2ETasks(): Chainable<void>;
      createE2ETask(title: string, category?: string): Chainable<ApiTask>;
    }
  }
}

// Removes all tasks whose title starts with [E2E], directly via the API
Cypress.Commands.add('deleteE2ETasks', () => {
  cy.request<ApiTask[]>('GET', API_URL).then(({ body }) => {
    body
      .filter((task) => task.title.startsWith('[E2E]'))
      .forEach((task) => cy.request('DELETE', `${API_URL}/${task.id}`));
  });
});

// Creates a ready-made [E2E] task directly via the API and returns it (with its id)
Cypress.Commands.add('createE2ETask', (title: string, category = 'Family') => {
  const task = {
    title,
    category,
    status: 'In Progress',
    rating: 3,
    notes: 'Created by Cypress',
  };
  return cy.request<ApiTask>('POST', API_URL, task).then(({ body }) => body);
});

export {};
