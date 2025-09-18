import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Rota Inicial!");
  console.log("Usuario logado");
});

app.get("/usuario", (req, res) => {
  res.send("Rota user!");
});

app.listen(port, () => {
  console.log("Servidor Rodando na porta: 3000");
});
