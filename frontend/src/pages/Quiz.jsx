import { useState } from "react";

const questions = [
  {
    question: "What should you do during an earthquake?",
    options: [
      "Run outside immediately",
      "Drop, Cover and Hold",
      "Stand near a window",
      "Use an elevator",
    ],
    answer: "Drop, Cover and Hold",
  },
  {
    question: "What should you do during a flood?",
    options: [
      "Walk through moving water",
      "Stay in a low area",
      "Move to higher ground",
      "Drive through flood water",
    ],
    answer: "Move to higher ground",
  },
  {
    question: "What is the emergency number in India?",
    options: [
      "100",
      "101",
      "108",
      "112",
    ],
    answer: "112",
  },
];

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[currentQuestion];

  function handleAnswer(option) {
    const isCorrect = option === question.answer;

    const newScore = isCorrect ? score + 1 : score;

    setScore(newScore);

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const percentage = Math.round(
        (newScore / questions.length) * 100
      );

      localStorage.setItem(
        "quizResult",
        JSON.stringify({
          score: newScore,
          total: questions.length,
          percentage: percentage,
        })
      );

      setFinished(true);
    }
  }

  function restartQuiz() {
    setCurrentQuestion(0);
    setScore(0);
    setFinished(false);
  }

  if (finished) {
    return (
      <div className="quiz-container">
        <div className="quiz-result">
          <p className="section-tag">KNOWLEDGE CHECK</p>

          <h1>Quiz Completed! 🎉</h1>

          <p>Your score is:</p>

          <div className="score">
            {score} / {questions.length}
          </div>

          <p>
            Your preparedness score is{" "}
            <strong>
              {Math.round((score / questions.length) * 100)}%
            </strong>
          </p>

          <p>
            {score === questions.length
              ? "Excellent! You are well prepared."
              : "Keep learning and improve your disaster preparedness."}
          </p>

          <button onClick={restartQuiz}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <p className="section-tag">KNOWLEDGE CHECK</p>

      <h1>Disaster Preparedness Quiz</h1>

      <p>
        Question {currentQuestion + 1} of {questions.length}
      </p>

      <div className="quiz-card">
        <h2>{question.question}</h2>

        <div className="quiz-options">
          {question.options.map((option) => (
            <button
              key={option}
              onClick={() => handleAnswer(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Quiz;