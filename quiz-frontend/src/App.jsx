import React from "react";
import QuizPage from "./components/QuizPage";

function App() {
  return <QuizPage />;
}

export default App;


// import { useState } from "react";
// import axios from "axios";
// import "./App.css"; // raw CSS

// function App() {
//   const [topic, setTopic] = useState("");
//   const [quiz, setQuiz] = useState([]);
//   const [current, setCurrent] = useState(0);
//   const [selected, setSelected] = useState(null);
//   const [showExplanation, setShowExplanation] = useState(false);

//   const fetchQuiz = async () => {
//     try {
//       const res = await axios.post("http://localhost:5000/generate-quiz", {
//         topic,
//       });
//       setQuiz(res.data);
//       setCurrent(0);
//       setSelected(null);
//       setShowExplanation(false);
//     } catch (err) {
//       console.error(err);
//       alert("Error fetching quiz!");
//     }
//   };

//   const handleAnswer = (option) => {
//     setSelected(option);
//     setShowExplanation(true);
//   };

//   const nextQuestion = () => {
//     setCurrent((prev) => prev + 1);
//     setSelected(null);
//     setShowExplanation(false);
//   };

//   if (quiz.length === 0) {
//     return (
//       <div className="app">
//         <h1>Quiz Generator</h1>
//         <input
//           type="text"
//           value={topic}
//           onChange={(e) => setTopic(e.target.value)}
//           placeholder="Enter a topic..."
//         />
//         <button onClick={fetchQuiz}>Generate Quiz</button>
//       </div>
//     );
//   }

//   const q = quiz[current];

//   return (
//     <div className="app">
//       <h2>
//         Question {current + 1} of {quiz.length}
//       </h2>
//       <p>{q.question}</p>

//       <div className="options">
//         {q.options.map((opt, i) => {
//           let className = "option";
//           if (selected) {
//             if (opt === q.answer) className += " correct";
//             else if (opt === selected) className += " wrong";
//           }
//           return (
//             <button
//               key={i}
//               className={className}
//               disabled={!!selected}
//               onClick={() => handleAnswer(opt)}
//             >
//               {opt}
//             </button>
//           );
//         })}
//       </div>

//       {showExplanation && (
//         <div className="explanation">
//           <p>{q.explanation}</p>
//           {current < quiz.length - 1 ? (
//             <button onClick={nextQuestion}>Next</button>
//           ) : (
//             <p>🎉 Quiz complete!</p>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;
