const { default: mongoose } = require("mongoose");
const Task= require("../models/Task.model")

const paginationHelper=require("../../../helpers/pagination.helper")
const searchHelper=require("../../../helpers/searchKeyword.helper")

// [GET] /api/v1/tasks
module.exports.index= async (req, res) => {
    console.log(req.query);
    const find={
        deleted:false,
    }


    //---- Lọc trạng thái
    if (req.query.status){
        find.status=req.query.status;
    }
    //--------------------
    
    
    //---- Sắp xếp theo tiêu chí
    const sort={};
    if (req.query.sortKey && req.query.sortValue){
        if (req.query.sortValue==="asc" || req.query.sortValue==="desc" 
            || req.query.sortValue==="ascending" || req.query.sortValue==="descending")
            sort[req.query.sortKey]=req.query.sortValue;
    }
    //--------------------
    

    //---- Phân trang 
    const InitPagination={
        currentPage:1,
        limitTask:4
    }
    const countTask= await Task.countDocuments({});
    const pagination= paginationHelper(InitPagination,countTask,req.query);
    //--------------------


    //---- Tìm kiếm 
    const searchObj= searchHelper(req.query);
    if (searchObj.keyword)
        find.title=searchObj.regex;
    //--------------------


    
    // Để trả về dữ liệu cho frontend dùng res.json()
    const tasks= await Task.find(find).sort(sort).limit(pagination.limitTask).skip(pagination.skip); 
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

// [PATCH] /api/v1/tasks/change-status/:id
module.exports.changeStatus= async (req, res) => {
    try {
        const id= req.params.id;
        const status=req.body.status;

        const statusArray=["initial","doing","finish","pending","notFinish"]
        if (!statusArray.includes(status)){
            res.json({
                code:400,
                message:"Không tồn tại"
            })
        }

        await Task.updateOne({
            _id:id
        },{
            status:status
        })
        
        res.json({
            code:200,
            message:"Cập nhật thành công trạng thái sản phẩm"
        })
    } catch (error) {
        res.json({
            code:400,
            message:"Không tồn tại"
        })
    }

}

// [PATCH] /api/v1/tasks/change-multi
module.exports.changeMulti= async (req, res) => {
    try {
        const {ids,key,value}= req.body;

        switch (key) {
            case "status":
                const statusArray=["initial","doing","finish","pending","notFinish"]
                if (!statusArray.includes(value)){
                    res.json({
                        code:400,
                        message:"Không tồn tại"
                    })
                }

                // Cách này xài cx đc nhưng có hàm sẵn r
                // ids.forEach(async (id) => {
                //     await Task.updateOne({_id:id},{status:value})
                // });
                await Task.updateMany({
                    _id: {$in: ids}
                },{
                    status:value
                })

                res.json({
                    code:200,
                    message:"Cập nhật thành công trạng thái các sản phẩm trên"
                })

                break;
            
            case "delete":
                 await Task.updateMany({
                    _id: {$in: ids}
                },{
                    deleted:true,
                    deletedAt: new Date()
                }) 

                res.json({
                    code:200,
                    message:"Đã xóa thành công",
                })
                break;    
                
            default:
                 res.json({
                    code:400,
                    message:"Không tồn tại"
                })
                break;
        }
        

    } catch (error) {
        res.json({
            code:400,
            message:"Không tồn tại"
        })
    }

}

// [POST] /api/v1/tasks/create
module.exports.create= async (req, res) =>{
    try {
       const task= new Task(req.body);
       const data= await task.save();
       
       res.json({
         code:200,
         message:"Đã tạo thành công",
         data:data
       })

    } catch (error) {
        res.json({
         code:400,
         message:"Lỗi !",

       })
    }
}

// [POST] /api/v1/tasks/edit
module.exports.edit= async (req, res) =>{
    try {
       const id=req.params.id;
       
       await Task.updateOne({_id:id},req.body) 

       res.json({
         code:200,
         message:"Đã chỉnh sửa thành công",
       })

    } catch (error) {
        res.json({
         code:400,
         message:"Lỗi !",

       })
    }
}

// [DELETE] /api/v1/tasks/delete/:id
module.exports.delete= async (req, res) =>{
    try {
       const id=req.params.id;
        await Task.updateOne({_id:id},{
            deleted:true,
            deletedAt: new Date()
        }) 
       

       res.json({
         code:200,
         message:"Đã xóa thành công",
       })

    } catch (error) {
        res.json({
         code:400,
         message:"Lỗi !",

       })
    }
}

// [DELETE] /api/v1/tasks/delete-multi
module.exports.deleteMulti= async (req, res) =>{
    try {
       const {ids}=req.body;

        await Task.updateMany({
            _id: {$in: ids}
        },{
            deleted:true,
            deletedAt: new Date()
        }) 
       

       res.json({
         code:200,
         message:"Đã xóa thành công",
       })

    } catch (error) {
        res.json({
         code:400,
         message:"Lỗi !",

       })
    }
}

