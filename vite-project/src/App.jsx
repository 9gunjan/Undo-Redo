import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([0]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleIncrement = () => {
    const newCount = count + 1;
    setCount(newCount);
    setHistory((prev) => [...prev.slice(0, currentIndex + 1), newCount]);
    setCurrentIndex((prev) => prev + 1);
  };

  const handleDecrement = () => {
    const newCount = count - 1;
    setCount(newCount);
    setHistory((prev) => [...prev.slice(0, currentIndex + 1), newCount]);
    setCurrentIndex((prev) => prev + 1);
  };

  const handleUndo = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setCount(history[currentIndex - 1]);
    }
  };

  const handleRedo = () => {
    if (currentIndex < history.length - 1) {
      setCurrentIndex((prev) => prev - 1);
      setCount(history[currentIndex + 1]);
    }
  };

  return (
    <div>
      {count}
      <button onClick={handleIncrement}>+</button>
      <button onClick={handleDecrement}>-</button>
      <button onClick={handleUndo} disabled={currentIndex === 0}>
        Undo
      </button>
      <button
        onClick={handleRedo}
        disabled={currentIndex === history.length - 1}
      >
        Redo
      </button>
    </div>
  );
}

export default App;
