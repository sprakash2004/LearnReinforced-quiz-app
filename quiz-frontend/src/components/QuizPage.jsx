import React, { useState, useEffect } from "react";
import axios from "axios";
import "./QuizPage.css"; // custom styles

function QuizPage() {
  const [topic, setTopic] = useState("");
  const [quiz, setQuiz] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [quizOver, setQuizOver] = useState(false);


  const fetchQuiz = async () => {
    try {
      const res = await axios.post("http://localhost:5000/generate-quiz", {
        topic,
      });
      setQuiz(res.data.questions || res.data); // handle both formats
      setCurrent(0);
      setSelected(null);
      setFeedback(null);
      setQuizOver(false);
    } catch (err) {
      console.error(err);
      alert("Error fetching quiz");
    }
  };

  const handleAnswer = (option) => {
    const correct = quiz[current].answer === option;
    setSelected(option);
    setFeedback({
      correct,
      explanation: quiz[current].explanation,
    });
  };

  const nextQuestion = () => {
    setSelected(null);
    setFeedback(null);
    setCurrent((prev) => prev + 1);
  };

  // detect quiz end
  useEffect(() => {
    if (quiz.length > 0 && current >= quiz.length) {
      setQuizOver(true);

      const timer = setTimeout(() => {
        setQuiz([]); // reset quiz
        setTopic(""); // clear topic for fresh input
        setCurrent(0);
        setSelected(null);
        setFeedback(null);
        setQuizOver(false);
      }, 3000); // auto reset after 3 sec

      return () => clearTimeout(timer);
    }
  }, [current, quiz]);

  // if (quiz.length === 0) {
  //   return (
  //     <div className="quiz-container">
  //       <h1 className="title">🎯 Quiz Generator</h1>
  //       <input
  //         type="text"
  //         placeholder="Enter a topic..."
  //         value={topic}
  //         onChange={(e) => setTopic(e.target.value)}
  //       />
  //       <button onClick={fetchQuiz}>Start Quiz 🚀</button>
  //     </div>
  //   );
  // }

  if(quiz.length === 0 && !quizOver) {
    return (
  <div className="quiz-container">
    <h1 className="title">🎯 LearnReinforced Quiz Generator</h1>
    <form
      onSubmit={(e) => {
        e.preventDefault();
        fetchQuiz();
      }}
    >
      <input
        type="text"
        placeholder="Enter a topic..."
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />
      <button type="submit">Start Quiz 🚀</button>
    </form>
  </div>
)}

  // if finished quiz
  if (quizOver) {
    return (
      <div className="quiz-container">
        <h2>🎉 Quiz Over!</h2>
        <p>Restarting in 3 seconds...</p>
      </div>
    );
  }
  if (current >= quiz.length) return null;

  const q = quiz[current];

  return (
    <div className="quiz-container">
      <h2 className="question">{q.question}</h2>
      <div className="options">
        {q.options.map((opt, idx) => (
          <button
            key={idx}
            className={`option-btn ${
              selected === opt
                ? feedback?.correct
                  ? "correct"
                  : "wrong"
                : ""
            }`}
            onClick={() => handleAnswer(opt)}
            disabled={selected}
          >
            {opt}
          </button>
        ))}
      </div>

      {feedback && (
        <div
          className={`feedback ${
            feedback.correct ? "feedback-correct" : "feedback-wrong"
          }`}
        >
          <p>{feedback.correct ? "✅ Correct!" : "❌ Wrong!"}</p>
          <p className="explanation">{feedback.explanation}</p>
        </div>
      )}

      {feedback && current < quiz.length - 1 && (
        <button className="next-btn" onClick={nextQuestion}>
          Next ➡️
        </button>
      )}

      {feedback && current === quiz.length - 1 && (
        <button className="next-btn" onClick={nextQuestion}>
          Finish 🏁
        </button>
      )}
    </div>
  );
}

export default QuizPage;
