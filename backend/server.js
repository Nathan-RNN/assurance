require("dotenv").config();

const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const contratRoutes = require("./routes/contrat.routes");
const cors = require("cors");

//express app
const app = express();

//middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cors());

app.use((req, res, next) => {
  console.log(`req.path=${req.path} || req.method=${req.method}`);
  next();
});

// routes
app.use("/contrats", contratRoutes);

// connect to db
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(
        `Connexion à la BD et au serveur réussi au port ${process.env.PORT}`
      );
    });
  })
  .catch((err) => {
    console.log(err);
  });
