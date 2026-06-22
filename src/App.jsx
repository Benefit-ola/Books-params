import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navigator } from "./component/Route/Navigation";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {Navigator.map((items, index) => (
            <Route key={index} path={items.path} element={items.element} />
          ))}
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
