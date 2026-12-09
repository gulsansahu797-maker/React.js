
import { useState, useCallback } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) {
      str += "0123456789";
    }

    if (charAllowed) {
      str += "!@#$%^&*()_+-=[]{}|;:,.<>?";
    }

    for (let i = 0; i < length; i++) {
      const char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  const copyPassword = useCallback(() => {
    navigator.clipboard.writeText(password);
    alert("Password copied!");
  }, [password]);

  return (
    <div className="container">
      <h1>Password Generator</h1>

      <div className="password-box">
        <input
          type="text"
          value={password}
          placeholder="Your password"
          readOnly
        />

        <button onClick={copyPassword} disabled={!password}>
          Copy
        </button>
      </div>

      <div className="controls">
        <div className="length-control">
          <label>Password Length: {length}</label>

          <input
            type="range"
            min="6"
            max="30"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </div>

        <div className="options">
          <label>
            <input
              type="checkbox"
              checked={numberAllowed}
              onChange={() => setNumberAllowed((prev) => !prev)}
            />
            Numbers
          </label>

          <label>
            <input
              type="checkbox"
              checked={charAllowed}  
              onChange={() => setCharAllowed((prev) => !prev)}
            />
            Special Characters
          </label>
        </div>

        <button className="generate-btn" onClick={passwordGenerator}>
          Generate Password
        </button>
      </div>
    </div>
  );
}

export default App;
