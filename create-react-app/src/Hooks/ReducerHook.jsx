import React, { useReducer } from 'react'
const initalState = { count: 0 };
function reducer(state, action) {
    switch (action.type) {
        case "INCREMENT": return { count: state.count + 1 };
        case "DECREMENT": return { count: state.count - 1 }
        case "RESET": return initalState;
        default: return state;
    }
}

function ReducerHook() {
    const [state, dispatch] = useReducer(reducer, initalState)
    return (
        <div>
            <h1>{state.count}</h1>
            <button onClick={() => dispatch({ type: "INCREMENT" })}>+</button>
            <button onClick={() => dispatch({ type: "DECREMENT" })}>-</button>
            <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
        </div>
    )
}

export default ReducerHook
