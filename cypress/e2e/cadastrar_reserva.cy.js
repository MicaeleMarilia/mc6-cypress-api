/// <reference types="cypress" />

//suite / funcionalidade
import { faker } from '@faker-js/faker';
import dados from '../fixtures/body_cadastrar_reserva.json'
import dados_alterados from '../fixtures/body_alterar_reserva.json'
const gerador = require( '../fixtures/reserva_utils')

describe("Cadastrar reserva", () => {


    let token;
    //hooks -> Executa determinada funcao antes ou depois dos cenarios

    //Antes de todos os cenarios
    before(() => {
        console.log("Chamado antes de tudo!")

        cy.request({
            method: "POST",
            url: "https://restful-booker.herokuapp.com/auth",
            body: {
                "username": "admin",
                "password": "password123"
            }
        }).then((resposta) => { //Quando receber o retorno da execucao anterior, faz a validacao
            token = resposta.body.token
            console.log("Meu token " + token)
        })
    })

    /*
    //Antes de cada cenarios
    beforeEach(() => {
        console.log("Chamado antes de cada cenarios!")
    })

    //Depois de todos os cenarios
    after(() => {
        console.log("Chamado depois de tudo!")
    })

    //Depois de cada cenarios
    afterEach(() => {
        console.log("Chamado depois de cada cenarios!")
    })
    */
    //cenarios


    //npm install @faker-js/faker

    it("Cadastrar reserva sem enviar dados", () => {
    
        cy.cadastrarReserva({})
        .then((resposta) => { //Quando receber o retorno da execucao anterior, faz a validacao
            console.log("Minha resposta: ", resposta)

            expect(resposta.status).to.equal(500)
        })
    })

    it("Cadastrar reserva com sucesso - Dados Aleatórios", () => {

        /*
        const payload_aleatorio = {
            "firstname": faker.person.firstName(),
            "lastname": faker.person.lastName(),
            "totalprice": Number(faker.finance.amount({dec: 0})), //Converter de string para numero
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2018-01-01",
                "checkout": "2019-01-01"
            },
            "additionalneeds": "Breakfast"
        }
            */
        const payload_aleatorio = gerador.gerarReserva()
    
        cy.cadastrarReserva(payload_aleatorio)
        .then((resposta) => { //Quando receber o retorno da execucao anterior, faz a validacao
            console.log("Minha resposta: ", resposta)

            expect(resposta.status).to.equal(200)
            expect(resposta.body.bookingid).not.be.NaN //Não é um valor indefinido
            expect(resposta.body.booking.firstname).to.equal(payload_aleatorio.firstname)
            expect(resposta.body.booking.totalprice).to.equal(payload_aleatorio.totalprice)
            //expect(resposta.body.booking.totalprice.toString()).to.equal(payload_aleatorio.totalprice) //Converter para string
        })
    })

    it("Cadastrar reserva com sucesso", () => {
        cy.cadastrarReserva(dados)
        .then((resposta) => { //Quando receber o retorno da execucao anterior, faz a validacao
            console.log("Minha resposta: ", resposta)

            expect(resposta.status).to.equal(200)
            expect(resposta.body.bookingid).not.be.NaN //Não é um valor indefinido
            expect(resposta.body.booking.firstname).to.equal(dados.firstname)
        })
    })


    it("Alterar reserva com sucesso", () => {
        cy.cadastrarReserva(dados)
        .then((resposta) => { //Quando receber o retorno da execucao anterior, faz a validacao
            console.log("Minha resposta cadastro: ", resposta)

            expect(resposta.status).to.equal(200)

            const id_reserva = resposta.body.bookingid
            cy.alterarReserva(dados_alterados, id_reserva, token)
            .then((resposta) => { //Quando receber o retorno da execucao anterior, faz a validacao
                console.log("Minha resposta alterar: ", resposta)

                expect(resposta.status).to.equal(200)
                expect(resposta.body.firstname).to.equal(dados_alterados.firstname)
            })
        })
    })

    it("Excluir reserva com sucesso", () => {
        cy.cadastrarReserva(dados)
        .then((resposta) => { //Quando receber o retorno da execucao anterior, faz a validacao
            console.log("Minha resposta cadastro: ", resposta)

            expect(resposta.status).to.equal(200)

            const id_reserva = resposta.body.bookingid

            cy.deletarReserva(id_reserva, token)
            .then((resposta) => { //Quando receber o retorno da execucao anterior, faz a validacao
                console.log("Minha resposta alterar: ", resposta)

                expect(resposta.status).to.equal(201)
                //expect(resposta.body.firstname).to.equal(dados_alterados.firstname)
            })
        })
    })

})

