const Task= require("../models/Task.model")


// [GET] /api/v1/tasks
module.exports.index= async (req, res) => {
    const find={
        deleted:false,
    }

    if (req.query.status){
        find.status=req.query.status;
    }

    

    const tasks= await Task.find(find) 
    
    //res.send('Danh Sách Công Việc')
    // Để trả về dữ liệu cho frontend dùng res.json()
    res.json(tasks);
}

// [GET] /api/v1/tasks/detail/:id
module.exports.detail= async (req, res) => {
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

}