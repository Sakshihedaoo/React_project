import { useState } from "react";

function EmployeePagination() {

    const employees = [
        { id: 1, name: "Rahul" },
        { id: 2, name: "Priya" },
        { id: 3, name: "Amit" },
        { id: 4, name: "Sneha" },
        { id: 5, name: "Raj" },
        { id: 6, name: "Neha" }
    ];

    const [currentPage, setCurrentPage] = useState(1);

    const recordsPerPage = 2;

    const totalPages = Math.ceil(
        employees.length / recordsPerPage
    );

    const startIndex = (currentPage - 1) * recordsPerPage;

    const currentEmployees = employees.slice(
        startIndex,
        startIndex + recordsPerPage
    );

    return (
        <div>

            <h2>Employee List</h2>

            {currentEmployees.map(emp => (
                <p key={emp.id}>{emp.name}</p>
            ))}

            <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => prev - 1)}
            >
                Previous
            </button>

            <span> Page {currentPage} of {totalPages} </span>

            <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => prev + 1)}
            >
                Next
            </button>

        </div>
    );
}

export default EmployeePagination;