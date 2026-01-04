import mongoose from "mongoose";
const mongo_URL="mongodb+srv://Manasa:Manasa@cluster0.z7ty8zn.mongodb.net/"
const mongoConnection=()=>{
    try {
        const connection =mongoose.connect(mongo_URL);
        console.log("Database connected")
    } catch (error) {
        console.log("Error in db")
        //console.log("error")
        
    }
}

export default mongoConnection;