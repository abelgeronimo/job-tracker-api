const fs = require('fs/promises');
function AvaliaCandidatura(candidaturas, statusdesejado ) 
{
    let candidaturas_aprovadas = []
    for (let candidatura of candidaturas) 
        {
            if (candidatura.Status === statusdesejado) 
                {candidaturas_aprovadas.push(candidatura) }
        }
    ListarCandidaturas(candidaturas_aprovadas)
    return candidaturas_aprovadas;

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

async function CarregarCandidaturas() 
{
    let candidaturas = []
    try { 
    
       const texto = await fs.readFile('Candidaturas.json', 'utf-8');
        return  JSON.parse(texto)
   
}
catch (error) {console.error(`Erro ${error.message} ao carregar o arquivo de candidaturas`)
return candidaturas}
}  

async function SalvarCandidaturas(Candidaturas) 
{
let texto = JSON.stringify(Candidaturas, null, 2);
await fs.writeFile('Candidaturas.json', texto);

}

module.exports = {AdicionarCandidaturas, AvaliaCandidatura, ListarCandidaturas, SalvarCandidaturas, CarregarCandidaturas};