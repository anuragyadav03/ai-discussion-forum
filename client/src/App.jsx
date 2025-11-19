import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import CreatePost from "./pages/CreatePost"; // <--- Import this

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreatePost />} /> {/* <--- Add this */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
