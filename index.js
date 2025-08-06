require("dotenv").config(); // from .env file
const express = require("express");
const app = express();
//const port = 3001;

app.get("/", (req, res) => {
  res.send("hello");
});

app.get("/twitter", (req, res) => {
  res.send("Utpanna");
});

app.get("/login", (req, res) => {
  res.send("<h1>user has to be logged in </h1>");
});

app.listen(process.env.PORT, () => {
  console.log(`app listening on port ${process.env.PORT}`);
});
