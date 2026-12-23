const {AdicionarCandidaturas, AvaliaCandidatura, ListarCandidaturas} = require('./Candidaturas')

let cand1 = {Empresa: "A", Vaga: "A", Status: "Rejeitado"}
let cand2 = {Empresa: "B", Vaga: "B", Status: "Rejeitado"}
let cand3 = {Empresa: "C", Vaga: "C", Status: "Rejeitado"}
let cand4 = {Empresa: "D", Vaga: "D", Status: "Aprovado"}

let Candidaturas = []
AdicionarCandidaturas(Candidaturas, cand1);
AdicionarCandidaturas(Candidaturas, cand2);
AdicionarCandidaturas(Candidaturas, cand3);
AdicionarCandidaturas(Candidaturas, cand4);

ListarCandidaturas(Candidaturas)

AvaliaCandidatura(Candidaturas, "Rejeitado")



