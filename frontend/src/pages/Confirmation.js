import React from "react";
import { Link } from "react-router-dom";

export default function Confirmation() {
  return (
    <div>
      <h3>Thank you!</h3>
      <p>Your responses have been submitted successfully.</p>
      <Link to="/survey" className="btn secondary">
        Take Survey Again
      </Link>
    </div>
  );
}
