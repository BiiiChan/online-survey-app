import React, { useEffect, useState } from "react";
import { api } from "../api/api";

export default function ViewResponses() {
  const [responses, setResponses] = useState([]);

  useEffect(() => {
    (async () => {
      const res = await api.get("/responses");
      setResponses(res.data);
    })();
  }, []);

  return (
    <div>
      <h3>All Responses</h3>
      {responses.length === 0 && <p>No responses yet</p>}
      {responses.map((r) => (
        <div key={r._id} className="card">
          <div className="small-muted">
            User: {r.user_id?.username || "Unknown"} —{" "}
            {new Date(r.submittedAt).toLocaleString()}
          </div>
          <div style={{ marginTop: 8 }}>
            {r.answers.map((a) => (
              <div
                key={a.question_id?._id || Math.random()}
                style={{ marginBottom: 6 }}
              >
                <div style={{ fontWeight: 700 }}>
                  {a.question_id?.question_text || "Question removed"}
                </div>
                <div>{a.answer}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
