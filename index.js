const express = require("express");
const app = express();
const port = 4000;

app.use(express.json()); 

let quotes = [
  "Cree en ti y solo en ti que lo lograrás.",
  "Si te caes limpiate el polvo y vuelve a pararte.",
  "tropezar solo te baja el ritmo mas no te detiene.",
  "El mundo se construye de a poco."
];

app.get("/random/quotes", (req, res) => {
  res.json(quotes);
});

//para la frase aleatoria
app.get("/random/quotes/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  res.json({ quote: quotes[randomIndex] });
});

// para meter una nueva frase :p
app.post("/random/quotes", (req, res) => {
  const { phrase } = req.body;
  if (!phrase) {
    return res.status(400).json({ error: "Debes enviar una frase." });
  }
  quotes.push(phrase);
  res.json({ message: "Frase agregada exitosamente.", quotes });
});

app.listen(port, () => {
  console.log(`Servidor de frases escuchando en http://localhost:${port}`);
});
