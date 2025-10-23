import React, { useState, useEffect } from "react";
import { api } from "../api/api";
import { useNavigate, useParams } from "react-router-dom";

export default function AddEditQuestion({ editMode }) {
  const [text, setText] = useState("");
  const [options, setOptions] = useState([""]);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (editMode && id) {
      (async () => {
        const res = await api.get("/questions");
        const q = res.data.find((x) => x._id === id);
        if (!q) return;
        setText(q.question_text);
        setOptions(q.options && q.options.length ? q.options : [""]);
      })();
    }
  }, [editMode, id]);

  const addOption = () => setOptions((prev) => [...prev, ""]);
  const updateOption = (i, val) =>
    setOptions((prev) => prev.map((o, idx) => (idx === i ? val : o)));
  const removeOption = (i) =>
    setOptions((prev) => prev.filter((_, idx) => idx !== i));

  const submit = async (e) => {
    e.preventDefault();
    const payload = {
      question_text: text,
      options: options.filter((o) => o && o.trim() !== ""),
    };
    try {
      if (editMode) {
        await api.put(`/questions/${id}`, payload);
      } else {
        await api.post("/questions", payload);
      }
      navigate("/admin");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div>
      <h3>{editMode ? "Edit" : "Add"} Question</h3>
      <form onSubmit={submit}>
        <label>Question</label>
        <textarea
          className="input"
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <label>Options (leave empty for open text)</label>
        {options.map((o, i) => (
          <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
            <input
              value={o}
              onChange={(e) => updateOption(i, e.target.value)}
            />
            <button
              type="button"
              onClick={() => removeOption(i)}
              className="btn secondary"
            >
              Remove
            </button>
          </div>
        ))}
        <button type="button" onClick={addOption} className="btn secondary">
          Add Option
        </button>
        <div style={{ marginTop: 12 }}>
          <button type="submit" className="btn">
            {editMode ? "Save" : "Add"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin")}
            className="btn secondary"
            style={{ marginLeft: 8 }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
