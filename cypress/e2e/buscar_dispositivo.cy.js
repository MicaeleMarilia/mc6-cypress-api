//suite / funcionalidade

describe("Buscar dispositivos", () => {
    //cenarios
    
    it("Buscar dispositivos exixtente", () =>{
        cy.request({
            method: "GET",
            url: "/objects/3"
        }).then((resposta) => { //Quando receber o retorno da execucao anterior, faz a validacao
            console.log("Minha resposta: ", resposta)

            expect(resposta.status).to.equal(200)
            expect(resposta.body.id).to.equal("3")
        })
    })

    
    it("Buscar dispositivos inexixtente", () =>{
        cy.request({
            method: "GET",
            id: "xpto",
            url: "/objects/xpto",
            failOnStatusCode: false //Para nao da erro quando quiser validar algo diferente de 200
    
        }).then((resposta) => { //Quando receber o retorno da execucao anterior, faz a validacao
            console.log("Minha resposta: ", resposta)

            expect(resposta.status).to.equal(404)
            expect(resposta.body.error).to.equal("Oject with id=xpto was not found.")
        })
    }) 

})

