import { useState } from "react";
import { SignIn, SignUp } from "@clerk/react";

export function AuthGate() {
  const [authView, setAuthView] = useState<"sign-in" | "sign-up">("sign-in");

  return (
    <div className="octoi-auth">
      <div className="octoi-auth__header">
        <span className="octoi-badge">OCTOI</span>
        <h1 className="octoi-auth__title">
          {authView === "sign-in" ? "Welcome back" : "Create your account"}
        </h1>
        <p className="octoi-auth__subtitle">
          Sign in to browse events and cast one vote per event.
        </p>
      </div>

      {authView === "sign-in" ? <SignIn /> : <SignUp />}

      <button
        type="button"
        onClick={() => setAuthView(authView === "sign-in" ? "sign-up" : "sign-in")}
        className="octoi-auth__toggle"
      >
        {authView === "sign-in"
          ? "Need an account? Sign up"
          : "Already have an account? Sign in"}
      </button>
    </div>
  );
}