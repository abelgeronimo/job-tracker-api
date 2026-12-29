const express = require('express');
const crypto = require('node:crypto');
const app = express();
const PORT = 3000;
const {AdicionarCandidaturas, AvaliaCandidatura, ListarCandidaturas, SalvarCandidaturas, CarregarCandidaturas} = require('../Candidaturas.js');

app.use(express.json());

app.get('/', (req, res) => {res.json({mensagem: 'API rodando'});
});

app.listen(PORT, () => {console.log(`Servidor rodando em http://localhost:${PORT} `)})

app.get('/candidaturas', async (req, res) => 
    {
        try
        {
            const candidaturas = await CarregarCandidaturas()
            const status = req.query.status;

             
    if (status) 
        {
            const filtradas = AvaliaCandidatura(candidaturas, status)
            res.json(filtradas);
        }
    else
        {
            res.json(candidaturas);
        }
    }

        catch (error)
        {
            res.status(500).json({erro: 'Erro ao carregar as candidaturas'})
        }
    });
   
app.post('/candidaturas', async (req, res) =>
{
        const {empresa, vaga, status} = req.body

    try 
    { 
        if (!empresa || !vaga || !status) {return res.status(400).json( {erro: "Empresa, vaga ou status invalidos!!!"})}
        else{ const candidaturas = await CarregarCandidaturas()
            const data = new Date ().toISOString(); const id = crypto.randomUUID();
            const novaCandidatura = {empresa, vaga, status, data, id }
            candidaturas.push(novaCandidatura);
            await SalvarCandidaturas(candidaturas);
            res.status(201).json(novaCandidatura); 
        }
    }
    catch (error)
    {
        res.status(500).json({erro: "Erro ao salvar a candidatura"})
    }
}
)

app.delete('/candidaturas/:id', async (req, res) => 
    {
        try {
            const {id} = req.params;
            const candidaturas = await CarregarCandidaturas()
            const index = candidaturas.findIndex((c) => c.id === id);
            if (index === -1) {res.status(404).json({erro: "Candidatura nao encontrada!!!"})}
            else 
                {   candidaturas.splice(index,1);
                    await SalvarCandidaturas(candidaturas);
                    res.json({mensagem: "Remoção concluida com sucesso!!!"})      
                }
            }
        catch (error)
        {
            res.status(500).json({erro: "Erro ao Deletar id"})
        }
})

app.get('/candidaturas', async(req, res) => 
    {   
        try {
            const candidaturas = await CarregarCandidaturas()
            const {id} = req.query;
            const index = candidaturas.findIndex((c) => c.id === id)
            if (index === -1) {res.status(404).json({erro: "Candidatura não encontrada!!!"})}
            else {res.json( candidaturas[index])}
            }
        catch (error)
            {
            res.status(500).json({erro: "Erro ao buscar candidatura!!!"})
            }
    })
    app.patch('/candidaturas/:id', async (req, res) => 
        {
            try
            {
                const {id} = req.params
                const {status} = req.body
                const candidaturas = await CarregarCandidaturas()
                const index = candidaturas.findIndex((c) => c.id === id)
                if (index === -1) {res.status(404).json({erro: "Candidatura não encontrada"})}
                else if(!status) {res.status(400).json({erro: "O novo status é obrigatorio"})}
                else{candidaturas[index].status = status
                    await SalvarCandidaturas(candidaturas)
                    res.json(candidaturas[index])
                }
            }
            catch (error) 
            {
                res.status(500).json({erro: "Erro ao alterar status"})
            }
        })