function EmployeeList(){
    const employees = [
        {id:1, name:"Priya", role:"Developer"},
        {id:2, name:"Rohit", role:"Designer"},
        {id:3, name:"Anjali", role:"Manager"}
    ]
    return(
        <div>
            <h1>Employee List</h1>
            {employees.map((employee) => (
                <div key={employee.id}>
                    <h2>{employee.name}</h2>
                    <p>{employee.role}</p>
                </div>
            ))}
        </div>
    );
}

export default EmployeeList;




// import { Button } from "@mui/material";
// import { useState } from "react";
// import axios from "axios";

// function EmployeeList() {

//     const [employees, setEmployees] = useState([]);
//     const [error, setError] = useState("");

//     const fetchEmployees = async () => {

//         try {
//             setError("");

//             const response = await axios.get(
//                 "/api/employees"
//             );

//             setEmployees(response.data);

//         } catch (err) {

//             setError(
//                 err.response?.data?.message ||
//                 "Unable to fetch employees"
//             );
//         }
//     };

//     return (
//         <div>
//             <Button onClick={fetchEmployees} variant="contained">
//                 Load Employees
//             </Button>

//             {error && <p>{error}</p>}

//             {employees.map(emp => (
//                 <p key={emp.id}>{emp.name}</p>
//             ))}
//         </div>
//     );
// }

// export default EmployeeList;