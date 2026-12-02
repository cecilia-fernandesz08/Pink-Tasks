require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");

const db = mysql.createPool({
host: process.env.DB_HOST,
port: Number(process.env.DB_PORT || 3306),
user: process.env.DB_USER,
password: process.env.DB_PASSWORD,
database: process.env.DB_NAME,
ssl: process.env.DB_SSL === 'true'
? { minVersion: 'TLSv1.2' }
: undefined,
waitForConnections: true,
connectionLimit: 5,
queueLimit: 0
});

const PORT =  process.env.PORT || 3000;

const app = express();

app.use(express.json());
app.use(express.static("public"));

db.getConnection((err, connection) => {
  if (err) {
    console.log("Erro ao conectar:", err);
    return;
  }

  console.log("Banco de dados MySQL conectado!");
  connection.release();
});

app.get("/tarefas", (req, res) => {
  const sql = "SELECT * FROM tarefas";
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ erro: "Erro ao buscar tarefas" });
    }
    res.json(results);
  });
});

app.post("/tarefas", (req, res) => {
  const { titulo, descricao, prioridade, status } = req.body;

  const prioridades = ["Baixa", "Média", "Alta"]; 

  if(!prioridades.includes(prioridade)) {
    return res.status(400).json({
      erro: "Prioridade inválida. Use 'Baixa', 'Média' ou 'Alta'.",
    });
  }

  if (!titulo || !prioridade || !status) {
    return res.status(400).json({
      erro: "Preencha todos os campos!",
    });
  }
  if (
    typeof titulo !== "string" ||
    typeof descricao !== "string" ||
    typeof prioridade !== "string" ||
    typeof status !== "string" ||
    !titulo.trim() ||
    !prioridade.trim() ||
    !status.trim()
  ) {
    return res.status(400).json({
      erro: "Os campos não podem ficar vazios!",
    });
  }

  const sql =
    "INSERT INTO tarefas (titulo, descricao, prioridade, status) VALUES (?, ?, ?, ?)";

  db.query(
    sql,
    [titulo.trim(), descricao.trim(), prioridade.trim(), status.trim()],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          erro: "Erro ao cadastrar tarefa",
        });
      }

      res.status(201).json({
        mensagem: "Tarefa cadastrada!",
        id: result.insertId,
      });
    },
  );
});

app.put("/tarefas/:id", (req, res) => {
  const { id } = req.params;
  const { titulo, descricao, prioridade, status } = req.body;

  const prioridades = ["Baixa", "Média", "Alta"];

  if(!prioridades.includes(prioridade)) {
    return res.status(400).json({
      erro: "Prioridade inválida. Use 'Baixa', 'Média' ou 'Alta'.",
    });
  }

  if (
    typeof titulo !== "string" ||
    typeof descricao !== "string" ||
    typeof prioridade !== "string" ||
    typeof status !== "string" ||
    !titulo.trim() ||
    !prioridade.trim() ||
    !status.trim()
  ) {
    return res.status(400).json({
      erro: "Preencha todos os campos corretamente!",
    });
  }
  db.query("SELECT id FROM tarefas WHERE id = ?", [id], (err, result) => {
    if (err) {
      return res.status(500).json({
        erro: "Erro ao atualizar tarefa",
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        erro: "Tarefa não encontrada!",
      });
    }
    const sqlUpdate =
      "UPDATE tarefas SET titulo = ?, descricao = ?, prioridade = ?, status = ? WHERE id = ?";
    
    db.query(
      sqlUpdate,
      [titulo.trim(), descricao.trim(), prioridade.trim(), status.trim(), id],
      (err,) => {
        if (err) {
          return res.status(500).json({
            erro: "Erro ao atualizar tarefa",
          });
        }
        res.json({
          mensagem: "Tarefa atualizada!",
          id,
        });
      }
    ); 
  });
});

app.delete("/tarefas/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM tarefas WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ 
        erro: "Erro ao excluir tarefa"
       });
      }
      
   if (result.affectedRows === 0) {
      return res.status(404).json({
        erro: "Tarefa não encontrada!"
      });
    }

    res.json({
      mensagem: "Tarefa excluída!",
      id
    });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
