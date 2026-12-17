import { createRoot } from "react-dom/client";
import { Site } from "./site/Site";
import "./base.css";

createRoot(document.getElementById("root")!).render(<Site />);
