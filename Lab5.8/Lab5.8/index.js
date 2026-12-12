const express = require("express");
const app = express();
const port = 3500;
//const backRoutes = require("./routes/backRoutes");
const swaggerUi = require("swagger-ui-express");
swaggerDocument = require("./swagger.json");
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(express.static("public"));
//app.use("/api", backRoutes);

app.get("/test", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening at
http://localhost:${port}`);
});
