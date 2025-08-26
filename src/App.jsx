import React from "react";
import "./App.css";

import UseStateDemo from "./jsx/useState";
import UseEffectDemo from "./jsx/useEffect";
import UseCallbackDemo from "./jsx/useCallback";
import UseContextDemo from "./jsx/useContext";
import UseImperativeHandleDemo from "./jsx/useImperativeHandle";
import UseLayoutEffectDemo from "./jsx/useLayoutEffect";
import UseMemoDemo from "./jsx/useMemo";
import UseReducerDemo from "./jsx/useReducer";
import UseRefDemo from "./jsx/useRef";

function App() {
  const hooks = [
    { title: "useState", component: <UseStateDemo />, icon: "⚡" },
    { title: "useEffect", component: <UseEffectDemo />, icon: "⏳" },
    { title: "useCallback", component: <UseCallbackDemo />, icon: "🔁" },
    { title: "useContext", component: <UseContextDemo />, icon: "🌐" },
    { title: "useImperativeHandle", component: <UseImperativeHandleDemo />, icon: "🛠️" },
    { title: "useLayoutEffect", component: <UseLayoutEffectDemo />, icon: "📐" },
    { title: "useMemo", component: <UseMemoDemo />, icon: "💾" },
    { title: "useReducer", component: <UseReducerDemo />, icon: "⚙️" },
    { title: "useRef", component: <UseRefDemo />, icon: "📌" },
  ];

  return (
    <div className="app-wrapper">
      <header className="navbar">
        <h1 className="logo">React Hooks Playground 🚀</h1>
      </header>

      <main className="content">
        <h2 className="subtitle">Eksperimen dengan berbagai React Hooks ✨</h2>

        <div className="grid">
          {hooks.map((hook, i) => (
            <div key={i} className="card">
              <h3 className="card-title">{hook.icon} {hook.title}</h3>
              <div className="demo">{hook.component}</div>
            </div>
          ))}
        </div>
      </main>

      <footer className="footer">
        <p>© 2025 Belajar React Hooks - Dibuat dengan ❤️</p>
      </footer>
    </div>
  );
}

export default App;
