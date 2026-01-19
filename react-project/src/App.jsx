import { Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import ItemsPage from "./pages/ItemsPage";
import AddItemPage from "./pages/AddITemPage";

function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<div>홈페이지</div>} />
        <Route path="/community" element={<div>자유게시판</div>} />
        <Route path="/items" element={<ItemsPage />} />
        <Route path="/additem" element={<AddItemPage />} />
      </Routes>
    </>
  );
}

export default App;
