import express from "express";
import morgan from "morgan";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import { loginEmployee } from "./Controllers/auth.controller.js";
import {
  createEmployee,
  deleteEmployee,
  getAllEmployees,
  getEmployeeByID,
  updateEmployee,
} from "./Controllers/employee.controller.js";
import { authorizeToken } from "./middleware/auth.middleware.js";
import { checkRole } from "./middleware/auth.middleware.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT;

//middlewares
//For logging information
app.use(morgan("dev"));
app.use(express.json());
app.use(cors()); //cors middleware


//Employee ko Routes
app.post("/employee", authorizeToken, checkRole, createEmployee);
app.get("/employee", authorizeToken, checkRole, getAllEmployees);
app.get("/employee/:id", getEmployeeByID);
app.put("/employee/:id", updateEmployee);
app.delete("/employee/:id", authorizeToken, deleteEmployee);
app.post("/auth", loginEmployee);

//Route to verify Token
app.get("/", authorizeToken, (req, res) => {
  res.status(200).json({ message: "Token verified" });
});

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Database Connection Established");
    app.listen(PORT, () => {
      console.log("server is running at port: ", PORT);
    });
  })
  .catch((err) => {
    console.log("Database Connection Failed.", err);
  });
