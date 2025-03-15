/*
New NLos Project(v.3 Alpha)
Copyright © Naoul all rights reserved.
System Boot file - System entry file
NEVER DELETE OR MOVE THIS FILE.
*/
console.log("NLos v.3 Alpha");
console.log("Copyright © 2023 Naoul all rights reserved.")
console.log("NLos Booting System is starting......")
const express = require("express");
const app = express();

app.use(express.static(__dirname + "/"), (_, res, next) => {
  res.status(404)
  res.sendFile(__dirname + "/404.html")
});

app.listen(8080);