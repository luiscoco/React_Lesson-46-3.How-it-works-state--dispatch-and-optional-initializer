export const initialArg = { initialCount: 10 };

export function init(arg) {
  console.log("Initializer called once");
  return { count: arg.initialCount };
}

export function lazyCounterReducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    default:
      return state;
  }
}
