require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = 3000;
const bcrypt = require("bcrypt");
const Registration = require("./models/registrationSchema");

// console.log(process.env.DB_USERNAME);
// console.log(process.env.DB_PASSWORD);
// console.log(process.env.DB_NAME);

//

mongoose
  .connect(
    `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.2tq416c.mongodb.net/${process.env.DB_NAME}?compressors=zlib`,
  )
  .then(() => console.log("Database Connected!"));

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.post("/registration", (req, res) => {
  let { username, email, password } = req.body;
  if (!username && !email && !password) {
    res.send({ error: "invalid info" });
  } else {
    bcrypt.hash(password, 10, function (err, hash) {
      let reg = new Registration({
        usernamer: username,
        email: email,
        password: hash,
      });
      reg.save();
      res.send({ success: "Registration done" });
    });
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
