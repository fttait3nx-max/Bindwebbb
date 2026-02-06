import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Protection against DevTools and inspection
if (import.meta.env.PROD) {
  // Disable right click
  document.addEventListener('contextmenu', (e) => e.preventDefault());

  // Disable F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
  document.addEventListener('keydown', (e) => {
    if (
      e.key === 'F12' ||
      (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J')) ||
      (e.ctrlKey && e.key === 'U')
    ) {
      e.preventDefault();
    }
  });

  // Disable console logging in production
  const noop = () => {};
  console.log = noop;
  console.info = noop;
  console.warn = noop;
  console.error = noop;
  console.debug = noop;
}

createRoot(document.getElementById("root")!).render(<App />);
