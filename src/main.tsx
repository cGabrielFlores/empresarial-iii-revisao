import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "next-themes";
import { LocaleProvider } from "@/lib/i18n";
import "@/styles/beui.css";
import "@/styles/app.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <LocaleProvider locale="pt-BR">
        <App />
      </LocaleProvider>
    </ThemeProvider>
  </StrictMode>,
);
