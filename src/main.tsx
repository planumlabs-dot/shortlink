import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { startKeepAlive } from "@/lib/api";

startKeepAlive();

createRoot(document.getElementById("root")!).render(<App />);
