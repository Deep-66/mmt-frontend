const mongoose=require("mongoose")

connectionString=process.env.DBSTRING

mongoose.connect(connectionString).then(()=>{
    console.log("Database connected successfully")
}).catch((err)=>{
    console.log(`MongoDB connection Failed due to ${err}`);
    
})