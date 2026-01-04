import express from "express";
import { createExpense, deleteData, displayData, singleView, updateData } from "../controller/expenseController.js";
//Instance
const router=express.Router();

//Routes
//Instance.httpMethod('path',handleFunction)
router.post('/add',createExpense);
router.get('/view',displayData);
router.get('/singleView/:id',singleView);
router.delete('/display/:sdm',deleteData);
router.put('/update/:id',updateData);






export default router;





