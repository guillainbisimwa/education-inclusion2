import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home11 from "./pages/Home11";
import SideBox from "./elements/SideBox";
import SubscribeModel from "./elements/SubscribeModel";

function App() {
  return (
    <>
      <div className="App">
        <div className="page-wraper">
          <BrowserRouter basename="/">            
            <SideBox />
            <SubscribeModel />
            <Routes>
              <Route path="/" element={<Home11 />} />
            </Routes>
          </BrowserRouter>
        </div>
      </div>
    </>
  );
}

export default App;
