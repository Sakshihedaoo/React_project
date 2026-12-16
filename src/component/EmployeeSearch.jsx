import { useState } from "react";

function EmployeeSearch() {

    const employees = [
        { id: 1, name: "Rahul", department: "IT" },
        { id: 2, name: "Priya", department: "HR" },
        { id: 3, name: "Amit", department: "Finance" },
        { id: 4, name: "Rahul Sharma", department: "HR" }
    ];

    const [search, setSearch] = useState("");

    const filteredEmployees = employees.filter(emp =>
        emp.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <input
                type="text"
                placeholder="Search employee..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {filteredEmployees.map(emp => (
                <p key={emp.id}>{emp.name}</p>
            ))}
        </div>
    );
}

export default EmployeeSearch;



// const employees = [
//     { id: 1, name: "Rahul", department: "IT" },
//     { id: 2, name: "Priya", department: "HR" },
//     { id: 3, name: "Amit", department: "IT" }
// ];

// const filteredEmployees = employees.filter(
//     emp => emp.department === "IT"
// );

// console.log(filteredEmployees);