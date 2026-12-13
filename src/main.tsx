import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ClerkProvider } from "@clerk/react";
import App from "./App.tsx";

function getPublishableKey(): string {
  const key = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
  if (!key) {
    throw new Error("Missing VITE_CLERK_PUBLISHABLE_KEY in .env");
  }
  return key;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ClerkProvider publishableKey={getPublishableKey()}>
      <App />
    </ClerkProvider>
  </StrictMode>
);