const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const incomeExpenseRoutes = require("./routes/incomeExpenseRoutes");

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/auth", authRoutes);
app.use("/api/income_expense", incomeExpenseRoutes);

mongoose.connect("mongodb+srv://sivakannan:kannan3010@cluster0.vxmojpg.mongodb.net/accountsDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
