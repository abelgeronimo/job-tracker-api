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

const candidaturas = [{Empresa: "A", Vaga: "analista", Status: "Entrevista"},
    {Empresa: "B", Vaga: "Consultor", Status: "Rejeitado"}, {Empresa: "C", Vaga: "Dev", Status: "Aprovado"},
    {Empresa: "C", Vaga: "Dev junior", Status:"Rejeitado"},{Empresa: "D", Vaga: "POO", Status: "Rejeitado"},
    {Empresa: "E", Vaga: "Scrum", Status: "Rejeitado"}]

Resultado = AvaliaCandidatura(candidaturas,"Rejeitado");
console.log(Resultado);
console.log(Resultado.length);