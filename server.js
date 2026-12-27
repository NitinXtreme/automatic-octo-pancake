import "dotenv/config"



import app from "./src/app";
import connectDB from "./src/common/config/db";



const start = async()=>{
    //connect to database

    await connectDB()
    app.listen(PORT,()=>{
        console.log(`server is running at ${PORT} in ${NODE_ENV} mode`)
    })
}
start().catch((err)=>{
    console.error("Failed to load server",err)
    process.exit(1)
})

const PORT=process.env.PORT||5000;