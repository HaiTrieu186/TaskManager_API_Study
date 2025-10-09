const express = require('express')
const app = express()
const database = require("./config/database")
require('dotenv').config()
const port = process.env.PORT;
const routesAPIv1= require("./api/v1/routes/index.route")
const bodyParser=require("body-parser")


database.connect();


// middleware để đọc json từ body request
// app.use(express.json()): dùng cái này cx đc (vì đã tích hợp sẵn), tuy nhiên ko có chắc năng đọc từ form
// --> dùng body-parser tiện hơn có 2 cái lun.
app.use(bodyParser.json())

routesAPIv1(app);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
