const express = require("express");
const pool = require("./db");
const app = express();
const PORT = 3000;
app.use(express.json());

app.get("/candidaturas", async (req, res) => {
  try {
    const { status } = req.query;
    let query = `SELECT e.nome AS empresa, e.id AS empresa_id, c.id, c.vaga, c.status FROM empresa as e
                JOIN  candidaturas as c ON e.id = c.empresa_id`;
    const params = [];
    if (status) {
      query += " Where c.status = $1";
      params.push(status);
    }
    query += " ORDER BY c.id ASC";
    const result = await pool.query(query, params);
    res.status(200).json(result.rows);
  } catch (error) {
    console.log(error);
    res.status(500).json({ erro: "Erro ao buscar candidaturas" });
  }
});

app.get("/", (req, res) => {
  res.json({ mensagem: "API rodando" });
});

app.post("/empresa", async (req, res) => {
  try {
    const { empresa } = req.body;
    if (!empresa) {
      return res.status(400).json({ erro: "Empresa é obrigatorio" });
    }
    let query = `INSERT INTO  empresa(nome) VALUES ($1) RETURNING *`;
    const params = [];
    params.push(empresa);
    const result = await pool.query(query, params);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao adicionar empresa" });
  }
});
app.post("/candidaturas", async (req, res) => {
  try {
    const { empresa_id, vaga, status } = req.body;
    if (!empresa_id || !vaga || !status) {
      return res
        .status(400)
        .json({ erro: "Os campos empresa_id, vaga, status são obrigatorios" });
    }

    let query = `INSERT INTO candidaturas(empresa_id, vaga, status)
                             VALUES ($1, $2, $3) RETURNING *`;
    const params = [empresa_id, vaga, status];
    const result = await pool.query(query, params);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    if (error.code === "23503") {
      return res.status(400).json({ erro: "Empresa não cadastrada" });
    }
    res.status(500).json({ erro: "Erro ao salvar a candidatura" });
  }
});
app.delete("/candidaturas/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ erro: "O id e obrigatorio" });
    }
    const params = [id];
    let query = `DELETE FROM candidaturas WHERE id = $1 RETURNING *;`;
    const result = await pool.query(query, params);
    if (result.rows.length === 0) {
      return res.status(404).json({ erro: "Id nao encontrado" });
    }
    res.json({ mensagem: "Candidatura removida com sucesso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Nao foi possivel remover a candidatura" });
  }
});

app.patch("/candidaturas/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { n_status } = req.body;
    if (!id) {
      return res.status(400).json({ erro: "O id e obrigatorio" });
    }
    if (!n_status) {
      return res.status(400).json({ erro: "O novo status e obrigatorio" });
    }
    let query = `UPDATE candidaturas SET status = $1 WHERE id = $2 RETURNING *;`;
    const params = [n_status, id];
    const result = await pool.query(query, params);
    if (result.rows.length === 0) {
      return res.status(404).json({ erro: "Id nao encontrado" });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao tentar alterar o status" });
  }
});
app.get("/candidaturas/resumo", async (req, res) => {
  try {
    let query = `SELECT status, COUNT(*) as total  FROM candidaturas GROUP BY candidaturas.status ORDER BY total DESC;`;
    const result = await pool.query(query);
    res.status(200).json(result.rows);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ erro: "Erro ao tentar exibir o total de candidaturas" });
  }
});
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT} `);
});
