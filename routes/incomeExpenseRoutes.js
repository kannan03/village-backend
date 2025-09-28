const express = require("express");
const IncomeExpense = require("../models/IncomeExpense");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// CREATE
router.post("/", async (req, res) => {
  try{
    console.log("111111111111111")
    const record = new IncomeExpense({ ...req.body });
    await record.save();
    res.json(record);
  
  }catch(err){
    console.log("error:", err)
  }
});

// READ
router.get("/", async (req, res) => {
  try{
    const records = await IncomeExpense.find({ });
    res.json(records);  
  }catch(err){
    console.log("error:", err)
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try{
    const updated = await IncomeExpense.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  }catch(err){
    console.log("error:", err)
  }

});

// DELETE
router.delete("/:id", async (req, res) => {
  try{
    console.log("ddddddddddddddddddddd")
    await IncomeExpense.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  }catch(err){
    console.log("error:", err)
  }

});

module.exports = router;
