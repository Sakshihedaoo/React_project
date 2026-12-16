import { useEffect, useState } from "react";

function Loading() {

    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchEmployees = async () => {

            try {

                const response = await api.get("/employees");

                setEmployees(response.data);

            } catch (err) {

                setError("Unable to load employees");

            } finally {

                setLoading(false);
            }
        };

        fetchEmployees();

    }, []);

    if (loading) {
        return <p>Loading employees...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (employees.length === 0) {
        return <p>No employees found.</p>;
    }

    return (
        <div>
            <h2>Employee List</h2>

            {employees.map(emp => (
                <p key={emp.id}>{emp.name}</p>
            ))}
        </div>
    );
}

export default Loading;