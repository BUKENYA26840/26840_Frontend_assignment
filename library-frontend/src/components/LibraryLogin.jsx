import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LibraryButton from "./LibraryButton";
import "./LibraryLogin.css";
function LibraryLogin() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [hasAccount, setHasAccount] = useState(true);
  const navigate = useNavigate();

  function loginCheck() {
    if (userName === "admin" && password === "12345") {
      navigate("/main");
    } else {
      alert("Invalid username or password. Please try again.");
    }
  }

  function toggleForm() {
    setHasAccount((currentValue) => !currentValue);
  }
  return (
    <div className="library-auth-wrapper">
      {hasAccount ? (
        <div className="library-auth-card">
          <h1>Sign In</h1>
          <label>UserName:</label>
          <input
            type="text"
            placeholder="Enter your username"
            onChange={(event) => setUserName(event.target.value)}
          />
          <br />
          <label>Password:</label>
          <input
            type="password"
            onChange={(event) => setPassword(event.target.value)}
          />
          <br />
          <LibraryButton buttonLabel="LOGIN" buttonAction={loginCheck} />
          <LibraryButton buttonAction={toggleForm} buttonLabel="Don't you have an account?" />
        </div>
      ) : (
        <div className="library-auth-card">
          <h1>Sign Up</h1>
          <label>Student ID:</label>
          <input
            type="text"
            placeholder="Enter your student ID"
          />
          <br />
          <label>Email:</label>
          <input type="email" />
          <br />
          <label>Password:</label>
          <input
            type="password"
            onChange={(event) => setPassword(event.target.value)}
          />
          <br />
          <LibraryButton buttonLabel="Create Account" buttonAction={loginCheck} />
          <LibraryButton buttonAction={toggleForm} buttonLabel="Already have an account?" />
        </div>
      )}
    </div>
  );
}

export default LibraryLogin;
