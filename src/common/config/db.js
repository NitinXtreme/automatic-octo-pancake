import mongoose from "mongoose"

const connectDB = async ()=>{
    const connectioninstanc=mongoose.connect(process.env.MONGODB_URI);
        console.log(`mongoDb connected: ${connect.connection.host}`)
} 
export default connectDB