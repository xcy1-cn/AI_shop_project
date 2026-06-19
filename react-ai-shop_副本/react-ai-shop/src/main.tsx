import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "@/styles/index.scss";

ReactDOM.createRoot(document.getElementById("root")!).render(
  //  react.strictMode: 严格模式
  <React.StrictMode>
    {/* 支持路由跳转 */}
    <BrowserRouter>
    
        <App />
    
    </BrowserRouter>
  </React.StrictMode>,
);
