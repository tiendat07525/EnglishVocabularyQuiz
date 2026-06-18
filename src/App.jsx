import { useMemo, useState } from "react";
import Quiz from "./components/Quiz";
import { fallbackVocabulary } from "./data/fallbackVocabulary";
import { generateQuestions } from "./utils/generateQuestion";

function App() {
  const [mode, setMode] = useState("en-to-vi");

  const quizData = useMemo(() => {
    return generateQuestions(fallbackVocabulary, mode);
  }, [mode]);

  return (
    <div className="container">
      <h1>English Vocabulary Quiz</h1>
      <div className="mode-buttons">
        <button
          className={mode === "en-to-vi" ? "active" : ""}
          onClick={() => setMode("en-to-vi")}
        >
          English - Vietnamese
        </button>
        <button
          className={mode === "vi-to-en" ? "active" : ""}
          onClick={() => setMode("vi-to-en")}
        >
          Vietnamese - English
        </button>
      </div>
      <Quiz key={mode} quizData={quizData} />
    </div>
  );
}

export default App;
