

import { useState } from "react";
import "./App.css";

function App() {
  const [color, setColor] = useState("olive");

  return (
    <div
      className="main-screen"
      style={{ backgroundColor: color }}
    >
      <div className="button-container">
        <div className="button-box">

          <button
            className="color-btn red"
            onClick={() => setColor("red")}
          >
            Red
          </button>

          <button
            className="color-btn blue"
            onClick={() => setColor("blue")}
          >
            Blue
          </button>

          <button
            className="color-btn green"
            onClick={() => setColor("green")}
          >
            Green
          </button>

          <button
            className="color-btn yellow"
            onClick={() => setColor("yellow")}
          >
            Yellow
          </button>

          <button
            className="color-btn black"
            onClick={() => setColor("black")}
          >
            Black
          </button>

          <button
            className="color-btn pink"
            onClick={() => setColor("pink")}
          >
            Pink
          </button>
          <button
            className="color-btn brown"
            onClick={() => setColor("brown")}
          >
            Brown
          </button>

        </div>
      </div>
    </div>
  );
}

export default App;
