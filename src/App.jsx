import { BrowserRouter, Routes, Route } from "react-router";
import Search from "./pages/Search";
import RecipeDetails from "./pages/RecipeDetails";
// import css file which contains all the styles
import "./index.css";


export default function App() {
  return (
    <BrowserRouter>
      <div className="p-10 max-w-3xl mx-auto">
        <Routes>
          <Route path="/" element={<Search />} />
          <Route path="/recipe/:id" element={<RecipeDetails />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
