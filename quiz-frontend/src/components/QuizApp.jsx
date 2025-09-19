import React, { useEffect, useState } from "react";
import axios from "axios";
import "./QuizApp.css";   // ✅ import CSS

export default function QuizApp() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  
  useEffect(() => {
    axios.get("/api/questions")   // using proxy (vite.config.js)
      .then(res => setQuestions(res.data))
      .catch(err => console.error("Error fetching questions:", err));
  }, []);

  
  const handleSelect = (qid, option) => {
    setAnswers(prev => ({ ...prev, [qid]: option }));
  };

  
  const handleSubmit = async () => {
    const payload = Object.entries(answers).map(([qid, val]) => ({
      questionId: Number(qid),
      givenAnswer: val
    }));

    try {
      const res = await axios.post("/api/quiz/submit", payload);
      setResult(res.data);
    } catch (e) {
      console.error("Error submitting quiz:", e);
      alert("Submit failed - check backend is running.");
    }
  };

  return (
    <div className="quiz-container">
      <div className="quiz-box">
        <h1>Quiz App</h1>

        {questions.map((q) => (
          <div key={q.id} className="question-block">
            <p><b>{q.questionText}</b></p>
            <div>
              {["A", "B", "C", "D"].map(opt => (
                <label key={opt} style={{ display: "block", margin: "4px 0" }}>
                  <input
                    type="radio"
                    name={`q-${q.id}`}
                    value={opt}
                    onChange={() => handleSelect(q.id, opt)}   
                  />
                  {q[`option${opt}`]}
                </label>
              ))}
            </div>
          </div>
        ))}

        <button onClick={handleSubmit}>Submit</button>

        {result !== null && <h2>Your Score: {result}</h2>}  
      </div>
    </div>
  );
}
