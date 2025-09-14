import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

import "./App.css";

function App() {
  const userId = 2;
  const [count, setCount] = useState(0);

  useEffect(() => {
    async function fetchData() {
      try {
        const userRes = await fetch(
          `https://jsonplaceholder.typicode.com/users/${userId}`
        );

        const userData = await userRes.json();

        console.log(userData, "userData");

        const postsRes = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
        );

        const postsData = await postsRes.json();

        console.log(postsData, "postsData");

        window.dispatchEvent(
          new CustomEvent("updateWidgetUser", { detail: userData })
        );

        window.dispatchEvent(
          new CustomEvent("updateWidgetPosts", { detail: postsData })
        );
      } catch (error) {
        console.error("Erro ao buscar dados:", error);
      }
    }

    fetchData();
  }, []);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>

        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>Vite + React</h1>

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>

        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
