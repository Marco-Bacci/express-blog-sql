// importo il file dessert dentro la cartella data
const connection = require("../data/db.js");
// definizione delle funzioni
// index
const index = (req, res) => {
  const sql = "SELECT * FROM posts";
  connection.query(sql, (err, results) => {
    if (err) {
      return res
        .status(500)
        .json({ error: `errore durante l'esecuzione della query:` + err });
    }
    res.json(results);
  });
};
// show
const show = (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM posts WHERE id = ?";

  connection.query(sql, [id], (err, results) => {
    if (err) {
      return res
        .status(500)
        .json({ error: `errore durante l'esecuzione della query: ${err}` });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: "pizza non trovata" });
    }
    res.json(results[0])
  });
};

// create
const store = (req, res) => {
  console.log(req.body);
  // creo il nuovo id
  const newId = desserts[desserts.length - 1].id + 1;
  // destructuring
  const { title, content, image, tags } = req.body;

  // creo un nuovo oggetto dessert
  const newDessert = {
    id: newId,
    title,
    content,
    image,
    tags,
  };
  // aggiungo il nuovo dessert alla lista
  desserts.push(newDessert), console.log(desserts);
  res.status(201).json(newDessert);
};

// update
const update = (req, res) => {
  const id = parseInt(req.params.id);
  const dessert = desserts.find((item) => {
    return item.id === id;
  });
  if (!dessert) {
    return res
      .status(404)
      .json({ error: "404 Not Found", message: "Dolce non trovato" });
  }

  // destructuring

  const { title, content, image, tags } = req.body;

  // modifico i dati
  dessert.title = title;
  dessert.content = content;
  dessert.image = image;
  dessert.tags = tags;

  res.send(dessert);
};
// delete
const destroy = (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM posts WHERE id = ?";
  connection.query(sql, [id], (err) => {
    if (err) {
      return res
        .status(500)
        .json({ error: "errore nell'esecuzione della query" + err });
    }
    res.sendStatus(204);
  });
};

module.exports = {
  index,
  show,
  store,
  update,
  destroy,
};
