/// <reference types="cypress" />

//suite / funcionalidade
import dados from '../fixtures/body_cadastrar.json'

describe("Cadastrar dispositivos", () => {
    //cenarios

    it("Cadastrar dispositivos", () => {
        cy.request({
            method: "POST",
            url: "/objects",
            body: dados
        }).then((resposta) => { //Quando receber o retorno da execucao anterior, faz a validacao
            console.log("Minha resposta: ", resposta)

            expect(resposta.status).to.equal(200)
            expect(resposta.body.id).not.to.empty
            expect(resposta.body.data.year).to.equal(dados.data.year)
        })
    })


})

