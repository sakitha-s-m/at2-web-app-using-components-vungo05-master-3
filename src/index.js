import React from "react";
import { createRoot } from "react-dom/client";

//import css
import './css/style.css';
import './css/bootstrap.min.css';

//import Route Application component
import App from "./App";

const root = createRoot(document.getElementById("root"));
root.render(<App />);

