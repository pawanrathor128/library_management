const express = require("express");
const app = express();
const db = require("./config/db");
const authers = require("./routes/author");
const books = require("./routes/book");

const dotenv = require("dotenv");
dotenv.config();

const cors = require("cors");
app.use(cors());

app.use(express.json());

app.use("/author", authers);
app.use("/book", books);

Port = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("api is running");
});

app.listen(Port, () => {
  console.log("server is runnig on port number " + Port);
});
