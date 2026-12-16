// function App() {

import EmployeeList from "./component/EmployeeList";

import Forms from "./component/Forms";
import Effect from "./component/Effect";
import UseRef from "./component/Useref";
import Reducer from "./component/Reducer";
import Loading from "./component/Loading";
import EmployeeSearch from "./component/EmployeeSearch";
import EmployeePagination from "./component/EmployeePagination";




//   const name = "Sakshi";
//   const age = 25;
//   const city = "Nagpur";

//   return (
//     <div>
//       <h1>My React Application</h1>

//       <h2>Name: {name}</h2>
//       <h2>Age: {age}</h2>
//       <h2>City: {city}</h2>
//     </div>
//   );
// }

// export default App;



// function App() {

//   let a=10;
//   let b=20;

//   let sum=a+b;

//   return(
//     <div>
//       <h1>My React App</h1>
//       <h2> Addtion examples</h2>

//       <p>First number: {a}</p>
//       <p>Second number: {b}</p>
//       <h3>Result: {sum}</h3>
//     </div>
//   )
// }

// export default App;


// import Header from "./component/Header";
// function App() {
//   const name = "Sakshi";
//   return (
//     <div>
//       <Header/>
//       <h1>Hello {name}</h1>
//       <p>Welcome to my React application!</p>
//     </div>
//   )
// }

// export default App;


// import Employee from "./component/Employee";
// function App(){
//   return(
//     <div>
//       <Employee name="Rohit" role="Developer"/>
//       <Employee name='Priya' role='HR'/>
//     </div>
//   );
// }

// export default App;



//  import Counter from "./component/Counter";
// function App(){
//   return(
//     <div>
//       <Counter/>
//     </div>
//   )
// }

// export default App;



// //onClick
// function App() {
//   const handleClick =() =>{
//     alert("Button Clicked!");
//   }
//   return(
//     <button onClick={handleClick}>
//       Click me
//     </button>
//   )
// }
// export default App;



// // onChange
// import {useState} from "react";
// function App() {
//   const [name, setName] = useState("")

//   return(
//     <div>
//       <input type='text' onChange={(e) => setName(e.target.value)}/>

//       <h2>{name}</h2>
//     </div>
//   );
// }
// export default App;



function App() {
  return (
    <div>
      <EmployeePagination/>
    </div>
  )
}

export default App;

