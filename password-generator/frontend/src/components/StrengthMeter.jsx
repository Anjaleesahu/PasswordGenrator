
import React from "react";

function StrengthMeter({ strength }) {
  const colors = {
    Weak: "#ef4444",
    Medium: "#f59e0b",
    Strong: "#22c55e",
    "Very Strong": "#10b981",
    "Not generated": "#64748b"
  };

  return (
    <div className="strength-meter">
      <div className="strength-info">
        <span>Password Strength</span>
        <strong style={{ color: colors[strength] }}>
          {strength}
        </strong>
      </div>

      <div className="strength-track">
        <div
          className="strength-fill"
          style={{
            width:
              strength === "Weak" ? "25%" :
              strength === "Medium" ? "50%" :
              strength === "Strong" ? "75%" :
              strength === "Very Strong" ? "100%" : "0%",
            background: colors[strength]
          }}
        />
      </div>
    </div>
  );
}

export default StrengthMeter;
