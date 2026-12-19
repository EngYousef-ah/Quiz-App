// [question, [options], index of the correct option]
const raw = [
  [
    "What is JSX?",
    [
      "A syntax extension that looks like HTML inside JavaScript",
      "A database query language",
       "A CSS preprocessor",
      "A testing library"
    ],
  0],
  [
    "Which hook adds local state to a function component?",
     ["useEffect", "useState", "useRef", "useMemo"], 1],
  ["What does useState return?", ["Only the current value", "An object with get and set", "An array: the value and a setter", "A promise"], 2],
  ["When does an effect with an empty dependency array run?", ["After every render", "Before the first render", "Only when props change", "After the component mounts"], 3],
  ["Why do list items need a key prop?", ["To style each item", "To help React identify items between renders", "To sort the list", "To make items clickable"], 1],
  ["Which hook keeps a mutable value without causing a re-render?", ["useRef", "useState", "useReducer", "useContext"], 0],
  ["Props in React are:", ["Mutable by the child", "Stored in localStorage", "Read-only for the receiving component", "Only strings"], 2],
  ["What is useMemo for?", ["Caching a calculated value between renders", "Fetching data", "Creating a DOM node", "Handling routes"], 0],
  ["What does useCallback memoize?", ["A component's HTML", "A function definition", "An HTTP response", "A CSS class"], 1],
  ["Which hook reads a context value?", ["useProvider", "useStore", "useValue", "useContext"], 3],
  ["Where may hooks be called?", ["Inside loops", "Inside if statements", "At the top level of components or custom hooks", "In any JavaScript function"], 2],
  ["A custom hook's name must start with:", ["use", "hook", "on", "with"], 0],
  ["What is an effect's cleanup function for?", ["Deleting the component file", "Undoing subscriptions or timers", "Resetting all state", "Clearing the console"], 1],
  ["Which hook suits complex state transitions?", ["useId", "useRef", "useReducer", "useLayoutEffect"], 2],
  ["How should you update state based on the previous value?", ["count++", "setCount(c => c + 1)", "this.count += 1", "count = count + 1"], 1],
  ["What does React.memo do?", ["Skips re-rendering when props are unchanged", "Saves state to disk", "Creates a ref", "Lazy loads images"], 0],
  ["When does useLayoutEffect run?", ["Before rendering starts", "Only on unmount", "After the browser paints", "After DOM updates, before the browser paints"], 3],
  ["What is a controlled input?", ["An input that is disabled", "An input whose value is driven by React state", "An input with no events", "An input read only through a ref"], 1],
  ["What is a fragment (<>...</>) used for?", ["Adding an extra div", "Error handling", "Grouping elements without adding a DOM node", "Code splitting"], 2],
  ["Which pair is used for code splitting?", ["lazy and Suspense", "map and filter", "useId and useRef", "memo and Fragment"], 0],
];

export const questions = raw.map(([question, options, answer]) => ({ question, options, answer }));
export const SECONDS_PER_QUESTION = 20;
