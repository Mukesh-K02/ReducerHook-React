import { useReducer, useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  // initializing useReducer
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  // setting values through object
  let counterAction = {
    INCREMENT: "increment",
    DECREMENT: "decrement",
    RESET: "reset",
  };

  // reducer function handling the state
  let reducer = (state, action) => {
    // gets the type property passed from the obj
    switch (action.type) {
      case counterAction.INCREMENT:
        return { ...state, count: state.count + 1 };
      case counterAction.DECREMENT:
        return { ...state, count: state.count - 1 };
      case counterAction.RESET:
        return { ...state, count: 0 };
      default:
        return state;
    }
  };

  // console.log(state, dispatch);

  return (
    <>
      <h1>Reducer Hook</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>Increase</button>
        <button onClick={() => setCount((count) => count - 1)}>Decrease</button>
        <p>{count}</p>

        {/* passing parameter to dispatch function */}
        <button onClick={() => dispatch({ type: counterAction.INCREMENT })}>
          Increment
        </button>
        <button onClick={() => dispatch({ type: counterAction.DECREMENT })}>
          Decrement
        </button>
        <p>{state.count}</p>
        <button onClick={() => dispatch({ type: counterAction.RESET })}>
          Reset
        </button>
      </div>
    </>
  );
}

export default App;
