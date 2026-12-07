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