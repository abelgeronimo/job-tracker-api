const fs = require('fs')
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

function CarregarCandidaturas() 
{
    if(fs.existsSync('Candidaturas.json'))
    {
       const texto = fs.readFileSync('Candidaturas.json', 'utf-8');
        return  JSON.parse(texto)
    }
    else 
        {
            let candidaturas = []
            return candidaturas
        }
}

function SalvarCandidaturas(Candidaturas) 
{
let texto = JSON.stringify(Candidaturas, null, 2);
fs.writeFileSync('Candidaturas.json', texto);

}

module.exports = {AdicionarCandidaturas, AvaliaCandidatura, ListarCandidaturas, SalvarCandidaturas, CarregarCandidaturas};