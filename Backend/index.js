import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Rota Inicial!");
});

app.get("/user", (req, res) => {
  res.send("Rota user!");
});

app.listen(port, () => {
  console.log("Servidor Rodando na porta: 3000");
});
