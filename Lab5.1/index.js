const express = require("express");
const app = express();
const port1 = 80;
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello there!");
});

app.listen(port, () => {
  console.log(`Example app listening at
http://localhost:${port}`);
});

app.listen(port1, () => {
  console.log(`Example app listening at http://localhost:${port1}`);
});
