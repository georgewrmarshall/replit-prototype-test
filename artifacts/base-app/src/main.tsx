import { createRoot } from "react-dom/client";
import "@metamask/design-tokens/styles.css";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
