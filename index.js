const {AdicionarCandidaturas, AvaliaCandidatura, ListarCandidaturas, SalvarCandidaturas, CarregarCandidaturas} = require('./Candidaturas')


async function main () {

let Candidaturas = await CarregarCandidaturas()
const comando = process.argv[2];

switch (comando) {
  case "list":
    ListarCandidaturas(Candidaturas);
    break;

  case "add": {
    const empresa = process.argv[3];
    const vaga = process.argv[4];
    const status = process.argv[5];

    if (!empresa || !vaga || !status) {
      console.log('Para adicionar uma candidatura use: node index.js add "Empresa" "Vaga" "Status"');
    } else {
      AdicionarCandidaturas(Candidaturas, {
        Empresa: empresa,
        Vaga: vaga,
        Status: status
      });
      await SalvarCandidaturas(Candidaturas);
      console.log(`Adicionado: Empresa ${empresa} - Vaga ${vaga} - Status ${status}`);
    }
    break;
  }

  case "filter": {
    const statusbusca = process.argv[3];

    if (!statusbusca) {
      console.log('Modo de uso: node index.js filter Rejeitado (ou Entrevista, Aceito)');
    } else {
      let resultado_busca = AvaliaCandidatura(Candidaturas, statusbusca);
      ListarCandidaturas(resultado_busca)
    }
    break;
  }

  default:
    console.log("Comandos disponiveis: list, add, filter");
    break;
}
}
main();