const mongoose = require('mongoose');

module.exports.connect= async ()=>{
    try {
        await mongoose.connect(process.env.URL_MONGODB);        
        console.log("Kết nối mongoDB thành công");
    } catch (error) {
        console.log("Kết nối mongoDB thất bại: "+ error);
    }
}