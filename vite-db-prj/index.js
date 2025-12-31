const express = require("express");
const mdb = require("mongoose");
const cors = require('cors')
const Register = require("./models/registerSchema");
const app = express();
app.use(express.json());
app.use(cors())
mdb
  .connect("mongodb://localhost:27017/vcetDB")
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.log("MongoDB Connection Unsuccessfull", err);
  });
app.get("/", (req, res) => {
  res.send("Welcome to Backend Server");
});
app.get("/json", (req, res) => {
  res.json({ Message: "Welcome to Backend", Cluster: "MERN" });
});
app.get("/static", (req, res) => {
  res.sendFile("D:/FSWD/vite-db-prj/index.html");
});

app.post("/register", (req, res) => {
  console.log(req.body);
  const { username,email, password,dob,gender,mobile,address } = req.body;
  console.log(username,email, password,dob,gender,mobile,address);
  const newUser = new Register({
    uname:username,
    eid: email,
    pwd: password,
    dob: dob,
    gender: gender,
    mno: mobile,
    addr: address,
  });
  newUser.save();
  res.json({ "Msg": "Registered", "isRegister": true });
});
app.post("/login", async (req, res) => {
  const { email, password} = req.body;
  console.log(email, password);

  const existingUser = await Register.findOne({
    eid: email
  });
  if (existingUser) {
    if (existingUser.pwd == password) {
      res.json({ "Msg": "Login Successful", "isLogin": true });
    } else {
      res.json({ "Msg": "Invalid Password", "isLogin": false });
    }
  } else {
    res.json({ "Msg": "User Not Found", "isLogin": false });
  }
});

app.listen(3001, () => {
  console.log("Backend Server Started Successfully");
});
