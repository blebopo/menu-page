import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import MenuPage from "./pages/menu";
import PageNotFoundPage from "./pages/pageNotFound";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MenuPage />} />
          <Route path="*" element={<PageNotFoundPage />} />
          {/* <Route path="*" element={<PageNotFoundPage />} /> */}
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
