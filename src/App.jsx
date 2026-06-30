import { useState } from "react";
import SignupForm from "./components/SignupForm";
import ProfileForm from "./components/ProfileForm";
import "./App.css";

function App() {
  const [tab, setTab] = useState("signup");

  return (
    <div className="app">
      <div className="tabs">
        <button className={tab === "signup" ? "active" : ""} onClick={() => setTab("signup")}>
          Signup
        </button>
        <button className={tab === "profile" ? "active" : ""} onClick={() => setTab("profile")}>
          Profile
        </button>
      </div>
      {tab === "signup" ? <SignupForm /> : <ProfileForm />}
    </div>
  );
}

export default App;