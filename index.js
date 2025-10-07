const express = require('express')
const app = express()
const database = require("./config/database")
require('dotenv').config()
const port = process.env.PORT;
const routesAPIv1= require("./api/v1/routes/index.route")

database.connect();

routesAPIv1(app);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
