import React, { useEffect, useState } from "react";
import { api } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Survey() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/questions/random");
        setQuestions(res.data);
      } catch (err) {
        alert("Error fetching questions");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleChange = (qid, val) => {
    setAnswers((prev) => ({ ...prev, [qid]: val }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const payload = {
      answers: Object.keys(answers).map((qid) => ({
        question_id: qid,
        answer: answers[qid] || "",
      })),
    };
    try {
      await api.post("/responses", payload);
      navigate("/confirmation");
    } catch (err) {
      alert(err.response?.data?.message || "Submit failed");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (questions.length === 0) return <p>No questions available.</p>;

  return (
    <div>
      <h3>Survey</h3>
      <form onSubmit={submit}>
        {questions.map((q, idx) => (
          <div key={q._id} className="card">
            <div className="question-text">
              {(() => {
                const text =
                  q.question_text ||
                  q.text ||
                  q.question ||
                  q.title ||
                  "";
                return (
                  <>
                    {idx + 1}. {text || "Untitled question"}
                  </>
                );
              })()}
            </div>
            {q.options && q.options.length > 0 ? (
              <div>
                {q.options.map((opt) => (
                  <div key={opt} style={{ marginBottom: 6 }}>
                    <label>
                      <input
                        type="radio"
                        name={q._id}
                        onChange={() => handleChange(q._id, opt)}
                      />{" "}
                      {opt}
                    </label>
                  </div>
                ))}
              </div>
            ) : (
              <textarea
                rows={3}
                className="input"
                onChange={(e) => handleChange(q._id, e.target.value)}
              />
            )}
          </div>
        ))}
        <button className="btn" type="submit">
          Submit Answers
        </button>
      </form>
    </div>
  );
}
