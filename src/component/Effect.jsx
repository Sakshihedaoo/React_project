//**with dependency array**

import { useEffect, useState } from 'react';
import Button from '@mui/material/Button';

function Effect() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log('Count Changed:', count);
    }, [count]);

    return (
        <div>
            <h2>{count}</h2>

            <Button onClick={() => setCount(count - 1)} variant="outlined">
                Decrement
            </Button>
            <Button onClick={() => setCount(count + 1)} variant="contained">
                Increment
            </Button>

        </div>
    );
}

export default Effect;



// //**without dependency array**
//     useEffect(() => {
//         console.log('Component rendered');
//     });




// //**Empty dependency array[]**
// useEffect(() => {
//     console.log("Component mounted");
// }, []);





// import { useEffect, useState } from 'react';
// import axios from 'axios';

// function Employees() {
//     const [employees, setEmployees] = useState([]);

//     useEffect(() => {
//         const fetchEmployees = async () => {
//             try {
//                 const response = await axios.get(
//                     "http://localhost:5000/api/employees"
//                 );
//                 setEmployees(response.data);
//             } catch (error) {
//                 console.error("Error fetching employees:", error);
//             }
//         };
//         fetchEmployees();
//     }, []);

//     return (
//         <div>
//             <h2>Employee List</h2>
//             {employees.map((emp) => (
//                 <p key={emp.id}>{emp.name}</p>
//             ))}
//         </div>
//     );
// }

// export default Employees;