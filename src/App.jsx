import BasicCounter from "./BasicCounter";
import LazyCounter from "./LazyCounter";

export default function App() {
  return (
    <main>
      <h1>useReducer Initializer Demo</h1>
      <BasicCounter />
      <LazyCounter />
    </main>
  );
}
