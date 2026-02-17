import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import {
  decrement,
  fetchCountValue,
  increment,
} from "./features/Counter/counterSlice";

function App() {
  const dispatch = useDispatch();
  const { value, loading } = useSelector((s) => s.counter);
  console.log("🚀 ~ App ~ value:", value);

  return (
    <>
      <h1>Redux + thunk</h1>
      <h2>Count : {value}</h2>
      <button
        onClick={() => {
          dispatch(increment());
        }}
      >
        +
      </button>
      <button
        onClick={() => {
          dispatch(decrement());
        }}
      >
        -
      </button>

      <button
        onClick={() => {
          dispatch(fetchCountValue());
        }}
      >
        {loading ? "...loading" : "Added +5"}
      </button>
    </>
  );
}

export default App;
