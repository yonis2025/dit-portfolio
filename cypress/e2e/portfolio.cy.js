// Normal-speed recording
const backendUrl =
  Cypress.config('baseUrl').includes('localhost')
    ? 'http://localhost:3001'
    : 'https://yonis-portfolio-api.onrender.com'

describe('DIT Portfolio - End-to-End Testing', () => {

  it('Loads the homepage and navigates through all pages', () => {
    cy.visit('/')
    cy.contains('h1', 'Technology that').should('be.visible')
    cy.wait(5000)
    cy.screenshot('01-Homepage')

    cy.contains('button', /^About Me$/).click()
    cy.contains('Building with purpose.').should('be.visible')
    cy.wait(5000)
    cy.screenshot('02-About-Me')

    cy.contains('button', /^Projects$/).click()
    cy.contains('h2', 'BioShield X').should('be.visible')
    cy.contains('AEGIS DOME').should('be.visible')
    cy.wait(5000)
    cy.screenshot('03-Projects')

    cy.contains('button', /^Education$/).click()
    cy.contains('Software Engineering Technology').should('be.visible')
    cy.wait(5000)
    cy.screenshot('04-Education')

    cy.contains('button', /^Services$/).click()
    cy.contains('Web development').should('be.visible')
    cy.wait(5000)
    cy.screenshot('05-Services')

    cy.contains('button', /^Contact Me$/).click()
    cy.get('input[name="firstName"]').should('be.visible')
    cy.get('input[name="email"]').should('be.visible')
    cy.wait(5000)
    cy.screenshot('06-Contact')
  })

  it('Loads projects from the backend', () => {
    cy.intercept('GET', '**/api/projects').as('projects')

    cy.visit('/')
    cy.contains('button', /^Portfolio portal$/).click()

    cy.wait('@projects', { timeout: 60000 })
      .its('response.statusCode').should('eq', 200)

    cy.contains('h2', 'Portfolio Portal').should('be.visible')
    cy.wait(5000)
    cy.screenshot('07-Portfolio-Portal')
  })

  it('Displays registration and login forms', () => {
    cy.visit('/')
    cy.contains('button', /^Portfolio portal$/).click()

    cy.get('.pt-panel nav').contains('button', 'Signup').click()
    cy.get('.pt-panel input[type="email"]').should('be.visible')
    cy.get('.pt-panel input[type="password"]').should('be.visible')
    cy.wait(5000)
    cy.screenshot('08-Registration')

    cy.get('.pt-panel nav').contains('button', 'Signin').click()
    cy.get('.pt-panel input[type="email"]').should('be.visible')
    cy.wait(5000)
    cy.screenshot('09-Login')
  })

  it('Rejects invalid login credentials', () => {
    cy.visit('/')
    cy.contains('button', /^Portfolio portal$/).click()
    cy.get('.pt-panel nav').contains('button', 'Signin').click()

    cy.get('.pt-panel input[type="email"]')
      .type('invalid-test@example.com')

    cy.get('.pt-panel input[type="password"]')
      .type('InvalidPassword123')

    cy.get('.pt-panel button[type="submit"]').click()

    cy.get('.pt-panel [role="status"]', { timeout: 60000 })
      .should('contain.text', 'Invalid email or password')

    cy.wait(5000)
    cy.screenshot('10-Invalid-Login')
  })

  it('Protects project creation from unauthorized users', () => {
    cy.request({
      method: 'POST',
      url: `${backendUrl}/api/projects`,
      body: {},
      failOnStatusCode: false
    }).its('status').should('eq', 401)
  })

  it('Verifies MongoDB database connectivity', () => {
    cy.request(`${backendUrl}/api/health`)
      .then(response => {
        expect(response.status).to.eq(200)
        expect(response.body.database).to.eq('Connected')
      })
  })

})
