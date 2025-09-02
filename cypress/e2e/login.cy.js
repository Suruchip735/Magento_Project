import { faker } from '@faker-js/faker'
import { create } from 'domain';

function createAccount() {

    cy.contains('Create an Account').click()

    const Fname = faker.person.firstName();

    const Lname = faker.person.firstName();

    const uniqueNumber = faker.number.int({ min: 1000, max:9999})

    //const UserEmail = faker.person.UserEmail() 

    const yopEmail = `${Fname}.${Lname}${uniqueNumber}@yopmail.com`

    const passwd = faker.internet.password({
      length: 8, 
      memorable: false,
      pattern:  /[A-Za-z0-9!@#$%^&*]/
    })

    // Click on First name field 
    cy.get('[name="firstname"]').type(Fname) 



    // Type in Last name field 
    cy.get('[name="lastname"]').type(Lname)

    // Type in email field 
    cy.get('[name="email"]').type(yopEmail)

    // Type in password field 
    cy.get('.account > .password > .control > [name="password"]').type(passwd)

      cy.log(`Entered password: ${passwd}`) 
    // Type in confirm password field 
    cy.get('[name="password_confirmation"]').type(passwd)

    // Click on Create an Account 
    cy.get('#form-validate > .actions-toolbar > div.primary > .action').click() 

}

describe('template spec', () => {


  it('Women order - Jackets', () => {
    cy.visit('/')

    createAccount(); 
    
    // Click on Logo 
    cy.get('img').click()

    // Click on Women 
    cy.contains('span','Women').click() 
    
    // Click on Jacket menu item 
    cy.get('.categories-menu > :nth-child(2) > :nth-child(2) > a').dblclick({force:true}) 
    
    // Click on first product visible  
    cy.get('div[data-container="product-grid"]').first().click()

    // Select sizes 
    cy.get('.size > .swatch-attribute-options').first().dblclick({force:true})
    // Click to 'Add Cart'
    //cy.get('#product-addtocart-button').click()

    // Select sizes, color, static number = 7
    



    // Go for payment option 


  })

})

