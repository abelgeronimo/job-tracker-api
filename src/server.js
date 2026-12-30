const express = require('express');
const crypto = require('node:crypto');
const pool = require('./db');
const app = express();
const PORT = 3000;
const {AdicionarCandidaturas, AvaliaCandidatura, ListarCandidaturas, SalvarCandidaturas, CarregarCandidaturas} = require('../Candidaturas.js');

app.use(express.json());

    app.get('/candidaturas', async (req, res) => 
        {
            try 
            {
                const {status} = req.query;
                let query = `SELECT e.nome AS empresa, e.id AS empresa_id, c.id, c.vaga, c.status FROM empresa as e
                JOIN  candidaturas as c ON e.id = c.empresa_id`;
                const params = []
                if (status) 
                    {   query += ' Where c.status = $1'
                        params.push(status); 
                    }
                query +=' ORDER BY c.id ASC'
                const result = await pool.query(query,params)
                res.status(200).json(result.rows)
            }
            catch (error) 
            {   
                console.log(error)
                res.status(500).json({erro: 'Erro ao buscar candidaturas'})
            }
        } )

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
app.post('/empresa', async (req, res) => 
    {
        try 
        {
            const {empresa} = req.body
            if (!empresa) {return res.status(400).json({erro: 'Empresa é obrigatorio'})}
            let query = `INSERT INTO  empresa(nome) VALUES ($1) RETURNING *`
            const params = []
            params.push(empresa)
            const result = await pool.query(query, params)
            res.status(201).json(result.rows[0])
        }
        catch (error)
        {
            console.error(error)
            res.status(500).json({erro: 'Erro ao adicionar empresa'})
        }
    })
app.post('/candidaturas', async (req, res) =>
{

    try 
    { 
        const {empresa_id, vaga, status} = req.body
        if (!empresa_id||!vaga||!status) 
            {return res.status(400).json({erro: 'Os campos empresa_id, vaga, status são obrigatorios'})}
            
                let query = `INSERT INTO candidaturas(empresa_id, vaga, status)
                             VALUES ($1, $2, $3) RETURNING *`
                const params = [empresa_id, vaga, status]
                const result = await pool.query(query,params)
                res.status(201).json(result.rows[0]) 
    }
    catch (error)
    {
        console.error(error);
        if (error.code === '23503') {return res.status(400).json({error: 'Empresa não cadastrada'})}
        res.status(500).json({erro: "Erro ao salvar a candidatura"})
    }})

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