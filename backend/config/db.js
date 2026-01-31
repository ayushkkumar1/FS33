const mongoose = require('mongoose')

const connectDB = async (req, res)=>{
    try {
        let res = await mongoose.connect(process.env.MONGOOSE_URL);
        if (res) {
           console.log("mongoDB Connected!");
            
        } 
    } catch (error) {
        console.error("error in mongodb ", error);
        
    }
}


module.exports = connectDB;