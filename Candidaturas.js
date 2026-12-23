function AvaliaCandidatura(candidaturas, statusdesejado ) 
{
    let candidaturas_aprovadas = []
    for (let candidatura of candidaturas) 
        {
            if (candidatura.Status === statusdesejado) 
                {candidaturas_aprovadas.push(candidatura) }
        }
    ListarCandidaturas(candidaturas_aprovadas)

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

module.exports = {AdicionarCandidaturas, AvaliaCandidatura, ListarCandidaturas};