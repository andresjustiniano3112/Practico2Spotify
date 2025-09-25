const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const bodyParser = require("body-parser");
const db = require("./models");
const routes = require("./routes");
const path = require("path");

const app = express();
const PORT = 3000;


app.use(cors()); 
app.use(morgan("dev"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


app.use("/uploads", express.static(path.join(__dirname, "uploads")));


app.use("/api", routes);


db.sequelize.sync().then(() => {
  app.listen(PORT, () => console.log(`🚀 API corriendo en http://localhost:${PORT}`));
});

//db.sequelize.sync({ alter: true }).then(() => {
