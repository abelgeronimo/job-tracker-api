function AvaliaCandidatura(candidaturas, statusdesejado ) 
{
    let candidaturas_aprovadas = []
    for (let candidatura of candidaturas) 
        {
            if (candidatura.Status === statusdesejado) 
                {candidaturas_aprovadas.push(candidatura) }
        }
    return candidaturas_aprovadas    
}

function AdicionarCandidaturas(candidaturas, candidatura) 
{
    candidaturas.push(candidatura);
}

function ListarCandidaturas(candidaturas) 
{
    for (let candidatura of candidaturas) 
        {
            console.log(`${candidatura.Empresa} - ${candidatura.Vaga} - ${candidatura.Status}`)
        }
}
let candidaturas = [{Empresa: "A", Vaga: "analista", Status: "Entrevista"},
    {Empresa: "B", Vaga: "Consultor", Status: "Rejeitado"}, {Empresa: "C", Vaga: "Dev", Status: "Aprovado"},
    {Empresa: "C", Vaga: "Dev junior", Status:"Rejeitado"},{Empresa: "D", Vaga: "POO", Status: "Rejeitado"},
    {Empresa: "E", Vaga: "Scrum", Status: "Rejeitado"}]

let candidatura = {Empresa: "F", Vaga: "Dono", Status: "Rejeitado"};
AdicionarCandidaturas(candidaturas, candidatura);

ListarCandidaturas(candidaturas)
