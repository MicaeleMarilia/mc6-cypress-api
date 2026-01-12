/// <reference types="cypress" />


import dados_put from "../fixtures/body_atualizar.json"
import dados_post from "../fixtures/body_cadastrar.json"


describe("Atualizar Dispositivos", () => {

    let dispositivo_criado;
    before(() => {
        cy.request({
            method: "POST",
            url: "/objects",
            body: dados_post
        }).then((resposta) => { //Quando receber o retorno da execucao anterior, faz a validacao
            console.log("Dispositivo Cadastrado: ", resposta)
            expect(resposta.status).to.equal(200)
            expect(resposta.body.id).not.to.empty
            dispositivo_criado = resposta.body;
        })
    });


    it("Atualizar Dispositivos", () => {
        cy.request({
            method: "PUT",
            url: `/objects/${dispositivo_criado.id}`,
            body: dados_put
        }).then((resposta_up) => { //Quando receber o retorno da execucao anterior, faz a validacao
            console.log("Dispositivo Atualizado: ", resposta_up)

            expect(resposta_up.status).to.equal(200)
            expect(resposta_up.body.updatedAt).not.to.empty
        })
    })
})
