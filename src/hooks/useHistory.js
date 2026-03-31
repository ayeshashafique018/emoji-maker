import { useState } from "react";

export function useHistory(initial) {
  const [history, setHistory] = useState([initial]);
  const [index, setIndex] = useState(0);

  const push = (state) => {
    const newHistory = history.slice(0, index + 1);
    newHistory.push(state);
    setHistory(newHistory);
    setIndex(newHistory.length - 1);
  };

  const undo = () => {
    if (index === 0) return;
    setIndex(index - 1);
    return history[index - 1];
  };

  const redo = () => {
    if (index === history.length - 1) return;
    setIndex(index + 1);
    return history[index + 1];
  };

  return { push, undo, redo, history };
}