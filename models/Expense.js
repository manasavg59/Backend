import mongoose, { now } from "mongoose";
const {Schema}=mongoose;

const ExpenseSchema =new Schema({
  title:{
    type:String
   } ,
   amount:{
    type:Number
   },
   category:{
    type:String
   }  
},
{
timestamps:true
}

);
export default mongoose.model("Expense",ExpenseSchema);
