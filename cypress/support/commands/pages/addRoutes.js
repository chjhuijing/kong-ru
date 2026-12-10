  Cypress.Commands.add('addPath', (path) => {
    cy.get('[data-testid="route-form-paths-input-1"]')
      .type(path)
  })

   Cypress.Commands.add('clickSaveRouteBtn', () => {
     cy.get('[data-testid="route-create-form-submit"]').click()
     cy.url().should('include', 'routes');
  })

  Cypress.Commands.add('createRouteByBasic', (path) => {
     cy.addPath(path)
     cy.clickSaveRouteBtn()
})