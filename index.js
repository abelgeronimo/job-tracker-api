const {AdicionarCandidaturas, AvaliaCandidatura, ListarCandidaturas, SalvarCandidaturas, CarregarCandidaturas} = require('./Candidaturas')

let Candidaturas = CarregarCandidaturas()

let candidatura = {Empresa: "G", Vaga: "G", Status: "Rejeitado"}

AdicionarCandidaturas(Candidaturas,candidatura)

ListarCandidaturas(Candidaturas)

AvaliaCandidatura(Candidaturas, "Rejeitado")

SalvarCandidaturas(Candidaturas);



