const mongoose = require('mongoose')
async function connectToDB() {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("✅ DATABASE CONNECTION SUCCESS")
    }
    catch(err){
        console.log("❌ DATABASE CONNECTION FAILED:", err.message)
    }
}
module.exports=connectToDB