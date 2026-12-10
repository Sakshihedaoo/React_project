import { useReducer } from "react";
import Button from '@mui/material/Button';

const initialState = {
    count: 0
};

function reducer(state, action) {

    switch (action.type) {

        case "INCREMENT":
            return {
                count: state.count + 1
            };

        case "DECREMENT":
            return {
                count: state.count - 1
            };

        case "RESET":
            return {
                count: 0
            };

        default:
            return state;
    }
}

function Counter() {

    const [state, dispatch] = useReducer(
        reducer,
        initialState
    );

    return (
        <div>
            <h2>Count: {state.count}</h2>

            <Button onClick={() => dispatch({ type: "INCREMENT" })} variant="contained">
                Increment
            </Button>

            <Button onClick={() => dispatch({ type: "DECREMENT" })} variant="outlined">
                Decrement
            </Button>

            <Button onClick={() => dispatch({ type: "RESET" })} variant="text">
                Reset
            </Button>
        </div>
    );
}

export default Counter;