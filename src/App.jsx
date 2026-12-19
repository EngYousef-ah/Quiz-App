import { Route, Routes } from "react-router-dom";
import Questions from "./pages/Questions";
import Result from "./pages/Result";
import Home from "./pages/Home";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/questions" element={<Questions />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </>
  );
}

export default App;
