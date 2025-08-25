import employeeModel from "../models/employee.model.js";
import bcrypt from "bcrypt";

//adding employees
export async function createEmployee (req, res) {
    try {
        // 1. Extract the data
        const {name, email, designation, department, salary, password, userType} = req.body;

        // 2. Validate the data such as email, name, password and all
        if(!name || !email || !designation || !department || !salary || !password || !userType){
            return res.status(400).json({message: "All the fields are required!"});
        }

        // 3. Check if email already exists in database
        const isEmailExists = await employeeModel.findOne({email});
        if (isEmailExists) {
            return res.status(400).json({message: "This email already exists!"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);


        // 4. store the data in DB
        const employeeData = await employeeModel.create ({
            name, email, designation, department, salary, password: hashedPassword, userType
        })
        // 5. send successfull message
        return res.status(201).json({message: "User created Successfully!", data: employeeData});
        
    } catch (error) {
        // If any error occurs send response with error.
        console.log("Error:", error);
        res.status(500).json({message: "Internal Server Error"})
    }
}



//function to get all the employee data
 export async function getAllEmployees (req, res) {
    try {
        const allEmployee =await employeeModel.find();

        if (allEmployee.length === 0 ) {
            return res.status(404).json({message: "No-employee record found"});
        }

        res.status(200).json({message: "Data found", data: allEmployee});

        
    } catch (error) {
        console.log("Error while getting employee data:", error);
        res.status(500).json({message: "Internal Server Error"});
        
    }
}

//function to get employee by ID
export async function getEmployeeByID (req, res) {
    try {
        //1. Extract employee ID from the request parameters (req.params.id).
        const id = req.params.id;

        //2. Use EmployeeModel.findByID(id) to get the record.
        const employee = await employeeModel.findById(id);

        //3. If not found, return_404 with a message.
        if (!employee) {
            return res.status(404).json({messgae: "Employee not found."});
        }
            //4. If found, return the employee data with status 200.
            res.status(200).json({message: "Employees found", data: employee});
        
        
    } catch (error) {
        console.log("Error while getting employee bu ID:", error);
        res.status(500).json({message: "Internal Server error"});
        
    }
}

//function to update Employee data

export async function updateEmployee (req,res) {
    try {

        let hashedPassword;
       // 1. Kun employee ko data update garni ho?
       const id = req.params.id;

        //2. k k data update garne ho
        const {name, email, designation, department, userType, salary, password} = req.body;

        if(password) {
             hashedPassword = await bcrypt.hash(password, 10);
        }

        //3. la data update garum hai
         const updatedEmployee = await employeeModel.findByIdAndUpdate(id, {name, email, designation, department, userType, salary, password: hashedPassword},{
            new: true
        });

        //4. la message pathaidim
        res.status(200).json({message: "Employee data updated.", data: updateEmployee});
        
    } catch (error) {

        if(error.code === 11000 && error.keyPattern?.email) {
            return res.status(400).json({message: "Email already exists"});
        }
        console.log("Error while updating employee:", error);
        res.status(500).json({message: "Internal server error"});
        
    }

}

export async function deleteEmployee (req, res) {
    try {
        //1. kun employee ko delete garne id chaiyo
        const id = req.params.id;

        //2. delete the employee
        const deletedEmployee = await employeeModel.findByIdAndDelete(id);

        if(!deletedEmployee) {
            return res.status(404).json({message: "Employee to be deleted not found "});
        }

        return res.status(200).json({message: "Employee data deleted.", data: deletedEmployee});
        
    } catch (error) {
        console.log("Error while deleting employee:", error);
        res.status(500).json({message: "Internal Servor error"});
        
    }
}