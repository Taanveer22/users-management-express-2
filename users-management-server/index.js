const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 5000;

// middleware
app.use(cors());
app.use(express.json());

// users data
const usersData = [
  { id: 1, name: "asif", email: "asif@mail.com" },
  { id: 2, name: "adnan", email: "adnan@mail.com" },
  { id: 3, name: "masud", email: "masud@mail.com" },
];

// get() method
app.get("/", (req, res) => {
  res.send("server is running...");
});

// get() method
app.get("/users", (req, res) => {
  res.send(usersData);
});

// post() method
app.post("/users", (req, res) => {
  console.log("post api hitting...");
  console.log(req.body);
  const newUser = req.body;
  newUser.id = usersData.length + 1;
  usersData.push(newUser);
  res.send(newUser);
});

// listen() method
app.listen(port, () => {
  console.log(`server is running on port : 
    ${port}`);
});
