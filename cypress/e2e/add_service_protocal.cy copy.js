describe("Kong Manage test for service UI automation",() => {

    it("create a service by protocal",() => {
            let serviceId
            cy.gotoGatewayServices()

            cy.createServicesByProtocol("www.baidu.com")

            //get service id
            cy.url().then((url) => {
                serviceId = url.split('/services/')[1]
                cy.wrap(serviceId).as('serviceId')
            })

            cy.get('@serviceId').then((serviceId) =>{
                cy.get('.add-route-btn').click()
            cy.url().should('include',"routes/create").should('include',serviceId)
            cy.createRouteByBasic('/path')
        })    
    })

})