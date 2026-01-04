import express from "express"
import cors from "cors"
import mongoConnection from "./Db.js";
import expenseRouter from "./routes/expenseRouter.js"
const app= express(); 
//middleware
app.use(express.json())
app.use(cors())
mongoConnection();

app.get('/test',(req,res)=>{
    res.send("Hii iam backend")

})

const Port=7000;
//middleware
app.use('/expense',expenseRouter)

app.listen(Port,()=>{
    console.log("Backend runnig on the port",+Port)
})