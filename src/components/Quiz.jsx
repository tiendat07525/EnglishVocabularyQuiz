import { useState } from "react";
import Results from "./Results";

const Quiz = ({ quizData }) => {
  const [userAnswers, setUserAnswers] = useState(
    Array.from({ length: quizData.length })
  );
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isQuizEnded, setIsQuizEnded] = useState(false);

  if (!quizData || quizData.length === 0) {
    return <p>Không có câu hỏi nào</p>;
  }

  const selectedIndex = userAnswers[currentQuestion];
  const currentQuizItem = quizData[currentQuestion];
  const optionSelected =
    selectedIndex !== undefined ? currentQuizItem.options[selectedIndex] : "";

  const score = userAnswers.filter((answerIndex, questionIndex) => {
    if (answerIndex === undefined) {
      return false;
    }

    const question = quizData[questionIndex];
    return question.options[answerIndex] === question.answer;
  }).length;

  const handleSelectedOption = (index) => {
    const newUserAnswers = [...userAnswers];
    newUserAnswers[currentQuestion] = index;
    setUserAnswers(newUserAnswers);
  };

  const goNext = () => {
    if (currentQuestion === quizData.length - 1) {
      setIsQuizEnded(true);
      return;
    }

    setCurrentQuestion((prev) => prev + 1);
  };

  const goBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setIsQuizEnded(false);
    setUserAnswers(Array.from({ length: quizData.length }));
  };

  const rewatchQuiz = () => {
    setCurrentQuestion(0);
    setIsQuizEnded(false);
  };

  if (isQuizEnded) {
    return (
      <Results
        score={score}
        totalQuestionNum={quizData.length}
        restartQuiz={restartQuiz}
        rewatchQuiz={rewatchQuiz}
      />
    );
  }

  return (
    <div>
      <h2>Câu {currentQuestion + 1}</h2>
      <p className="question">{currentQuizItem.question}</p>

      {currentQuizItem.options.map((option, index) => (
        <button
          key={option}
          className={`option ${optionSelected === option ? "selected" : ""}`}
          disabled={!!optionSelected && optionSelected !== option}
          onClick={() => handleSelectedOption(index)}
        >
          {option}
        </button>
      ))}

      {optionSelected ? (
        optionSelected === currentQuizItem.answer ? (
          <p className="correct-answer">Câu trả lời của bạn chính xác</p>
        ) : (
          <p className="incorrect-answer">
            Câu trả lời của bạn chưa chính xác
          </p>
        )
      ) : (
        ""
      )}

      <div className="nav-buttons">
        <button onClick={goBack} disabled={currentQuestion === 0}>
          Quay lại
        </button>
        <button onClick={goNext} disabled={!optionSelected}>
          {currentQuestion === quizData.length - 1
            ? "Hoàn thành quiz"
            : "Kế tiếp"}
        </button>
      </div>
    </div>
  );
};

export default Quiz;
