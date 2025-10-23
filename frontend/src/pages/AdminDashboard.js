import React, { useEffect, useState } from "react";
import { api } from "../api/api";
import { Link, useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [questions, setQuestions] = useState([]);
  const navigate = useNavigate();

  const fetchQ = async () => {
    const res = await api.get("/questions");
    setQuestions(res.data);
  };

  useEffect(() => {
    fetchQ();
  }, []);

  const del = async (id) => {
    if (!window.confirm("Delete question?")) return;
    await api.delete(`/questions/${id}`);
    fetchQ();
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h3>Admin Dashboard</h3>
        <div>
          <Link to="/admin/add" className="btn">
            Add Question
          </Link>
          <Link
            to="/admin/responses"
            style={{ marginLeft: 8 }}
            className="btn secondary"
          >
            View Responses
          </Link>
        </div>
      </div>

      {questions.length === 0 && <p>No questions yet</p>}
      {questions.map((q) => (
        <div key={q._id} className="card">
          <div className="question-text">{q.question_text}</div>
          {q.options?.length > 0 && (
            <div className="small-muted">Options: {q.options.join(", ")}</div>
          )}
          <div style={{ marginTop: 8 }}>
            <button
              onClick={() => navigate(`/admin/edit/${q._id}`)}
              className="btn secondary"
            >
              Edit
            </button>
            <button
              onClick={() => del(q._id)}
              style={{ marginLeft: 8 }}
              className="btn"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
