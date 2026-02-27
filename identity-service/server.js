const express = require("express");
const sequelize = require("./config/db");

const app = express();
app.use(express.json());

sequelize.authenticate()
  .then(() => console.log("Database connected"))
  .catch(err => console.log(err));
  app.get("/", (req, res) => {
  res.send("Server is working!");
});

app.listen(3000, () => console.log("Server running on port 3000"));
