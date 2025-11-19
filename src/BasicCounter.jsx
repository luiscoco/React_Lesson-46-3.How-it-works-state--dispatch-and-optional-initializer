import { useReducer } from "react";
import { counterReducer, initialState } from "./basicCounterReducer";

export default function BasicCounter() {
  const [state, dispatch] = useReducer(counterReducer, initialState);

  function handleIncrement() {
    dispatch({ type: "increment" });
    console.log("After dispatch:", state.count);
  }

  return (
    <div>
      <h2>Basic Counter</h2>
      <p>Count: {state.count}</p>
      <button onClick={handleIncrement}>+</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}
