import { useReducer } from "react";
import { lazyCounterReducer, initialArg, init } from "./lazyCounterReducer";

export default function LazyCounter() {
  const [state, dispatch] = useReducer(
    lazyCounterReducer,
    initialArg,
    init
  );

  return (
    <div>
      <h2>Lazy Counter</h2>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
    </div>
  );
}
