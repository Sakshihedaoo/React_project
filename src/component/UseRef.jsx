// // **Focus an input field**//

// import { useRef } from "react";
// import Button from '@mui/material/Button';

// function UseRef() {
//     const inputRef = useRef(null);

//     const handleClick = () => {
//         inputRef.current.focus();
//     };

//     return (
//         <div>
//             <input
//                 ref={inputRef}
//                 type='text'
//                 placeholder='Enter your name' />
//             <Button onClick={handleClick} variant="contained">
//                 Focus Input
//             </Button>
//         </div>
//     );
// }

// export default UseRef;




// **Store a previous value**//

import { useEffect, useRef, useState } from "react";
import Button from '@mui/material/Button';

function Counter() {

    const [count, setCount] = useState(1);

    const previousCount = useRef();

    useEffect(() => {
        previousCount.current = count;
    }, [count]);

    return (
        <div>
            <h2>Current: {count}</h2>

            <h2>Previous: {previousCount.current}</h2>

            <Button onClick={() => setCount(count - 1)} variant="outlined">
                Decrement
            </Button>
            <Button onClick={() => setCount(count + 1)} variant="contained">
                Increment
            </Button>

        </div>
    );
}

export default Counter;