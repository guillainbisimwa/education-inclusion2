import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";
import "./assets/css/plugins.css";
import "./assets/css/templete.css";
import "./assets/css/skins.css";
// import "./assets/css/templete.min.css";
import "./assets/css/style.css";
import { AppContext } from "./contextApi.jsx";
// import './assets/css/skin/skin-1.css'

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppContext>
      <App />
    </AppContext>
  </StrictMode>
);
