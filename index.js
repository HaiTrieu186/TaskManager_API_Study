const express = require('express')
const app = express()
const database = require("./config/database")
require('dotenv').config()
const port = process.env.PORT;
const Task= require("./models/Task.model")

database.connect();

app.get('/task', async (req, res) => {
    const tasks= await Task.find({
        deleted:false,
    }) 
    console.log(tasks);
    
    //res.send('Danh Sách Công Việc')
    // Để trả về dữ liệu cho frontend dùng res.json()
    res.json(tasks);
})

app.get('/task/detail/:id', async (req, res) => {
    const id= req.params.id;

    try {
        const task= await Task.findOne({
            _id:id,
            deleted:false,
        })
        res.json(task) 
    } catch (error) {
        res.json("Không tìm thấy nhiệm vụ tương ứng !");
    }

})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
