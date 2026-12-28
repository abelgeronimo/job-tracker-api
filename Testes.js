const assert = require('assert');

const {AdicionarCandidaturas, AvaliaCandidatura, ListarCandidaturas, SalvarCandidaturas, CarregarCandidaturas} = require('./Candidaturas.js')

let Candidaturas = [{Empresa: "A", Vaga: "coveiro", Status: "Rejeitado"}, {Empresa: "B", Vaga: "cavoeiro", Status: "Rejeitado"}, {Empresa: "C", Vaga: "poveiro", Status: "Aprovado"}]


 assert.strictEqual(Candidaturas.length, 3)

assert.strictEqual(AvaliaCandidatura(Candidaturas, "Aprovado").length, 1)


console.log("Todos os testes passaram com sucesso!!!")