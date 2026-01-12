/// <reference types="cypress" />


import dados_post from "../fixtures/body_cadastrar.json"


describe("Excluir Dispositivos", () => {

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


    it("Excluir Dispositivos", () => {
        cy.request({
            method: "DELETE",
            url: `/objects/${dispositivo_criado.id}`,
            //body: dados_put
        }).then((resposta_del) => { //Quando receber o retorno da execucao anterior, faz a validacao
            console.log("Dispositivo Excluido: ", resposta_del)

            expect(resposta_del.status).to.equal(200)
            expect(resposta_del.body.message).to.equal(`Object with id = ${dispositivo_criado.id} has been deleted.`)
        })
    })
})
