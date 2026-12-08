// import {useState} from 'react';

// function EmployeeForm(){
//     const [name, setName] = useState("");

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         alert(`Employee name: ${name}`)
//     }

//     return(
//         <form onSubmit={handleSubmit}>
//             <input type="text" 
//             value={name} 
//             onChange={(e) => setName(e.target.value)}
//             placeholder="Enter employee name"
//             />    

//             <button type="submit">Submit</button>
//         </form>
//     )
// }

// export default EmployeeForm;



import { useRef } from 'react';

function EmployeeForm() {
    const nameRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(nameRef.current.value);
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text"
                ref={nameRef}
                placeholder="Enter employee name"
            />

            <button type="submit">Submit</button>
        </form>
    )
}

export default EmployeeForm;