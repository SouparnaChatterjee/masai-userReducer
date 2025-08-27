import React, { useReducer } from "react";

// Step 1: Initial state
const initialState = {
  count: 0,
};

// Step 2: Reducer function
const reducer = (state, action) => {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    case "DECREMENT":
      return { count: state.count - 1 };
    default:
      return state;
  }
};

function App() {
  // Step 3: useReducer
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter Application</h1>
      <h2>Count: {state.count}</h2>
      <button
        onClick={() => dispatch({ type: "INCREMENT" })}
        style={{ marginRight: "10px", padding: "10px 20px" }}
      >
        Increment
      </button>
      <button
        onClick={() => dispatch({ type: "DECREMENT" })}
        style={{ padding: "10px 20px" }}
      >
        Decrement
      </button>
    </div>
  );
}

export default App;
